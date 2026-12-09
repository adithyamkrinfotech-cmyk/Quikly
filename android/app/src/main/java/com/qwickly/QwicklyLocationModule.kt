package com.qwickly

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.PackageManager
import android.location.Geocoder
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import androidx.core.content.ContextCompat
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import java.util.Locale
import java.util.concurrent.Executors

class QwicklyLocationModule(reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  private val executor = Executors.newSingleThreadExecutor()

  override fun getName(): String = "QwicklyLocation"

  private fun hasLocationPermission(): Boolean {
    val fine = ContextCompat.checkSelfPermission(
      reactApplicationContext,
      Manifest.permission.ACCESS_FINE_LOCATION,
    ) == PackageManager.PERMISSION_GRANTED
    val coarse = ContextCompat.checkSelfPermission(
      reactApplicationContext,
      Manifest.permission.ACCESS_COARSE_LOCATION,
    ) == PackageManager.PERMISSION_GRANTED
    return fine || coarse
  }

  @SuppressLint("MissingPermission")
  @ReactMethod
  fun getCurrentLocation(promise: Promise) {
    if (!hasLocationPermission()) {
      promise.reject("PERMISSION_DENIED", "Location permission has not been granted.")
      return
    }

    val locationManager =
      reactApplicationContext.getSystemService(Context.LOCATION_SERVICE) as? LocationManager
    if (locationManager == null) {
      promise.reject("LOCATION_UNAVAILABLE", "Location service is unavailable on this device.")
      return
    }

    val bestLastKnown = getBestLastKnownLocation(locationManager)
    val now = System.currentTimeMillis()
    if (bestLastKnown != null && now - bestLastKnown.time < 2 * 60 * 1000L) {
      resolveLocationWithGeocode(bestLastKnown, promise)
      return
    }

    val provider = when {
      locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER) ->
        LocationManager.GPS_PROVIDER
      locationManager.isProviderEnabled(LocationManager.NETWORK_PROVIDER) ->
        LocationManager.NETWORK_PROVIDER
      else -> null
    }

    if (provider == null) {
      if (bestLastKnown != null) {
        resolveLocationWithGeocode(bestLastKnown, promise)
      } else {
        promise.reject("PROVIDER_DISABLED", "Location services are turned off.")
      }
      return
    }

    val handler = Handler(Looper.getMainLooper())
    var settled = false

    val listener = object : LocationListener {
      override fun onLocationChanged(location: Location) {
        if (settled) return
        settled = true
        handler.removeCallbacksAndMessages(null)
        locationManager.removeUpdates(this)
        resolveLocationWithGeocode(location, promise)
      }

      @Deprecated("Deprecated in Java")
      override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) {}
      override fun onProviderEnabled(provider: String) {}
      override fun onProviderDisabled(provider: String) {}
    }

    handler.post {
      try {
        locationManager.requestLocationUpdates(provider, 0L, 0f, listener, Looper.getMainLooper())
        handler.postDelayed({
          if (!settled) {
            settled = true
            locationManager.removeUpdates(listener)
            if (bestLastKnown != null) {
              resolveLocationWithGeocode(bestLastKnown, promise)
            } else {
              promise.reject("TIMEOUT", "Timed out while trying to get your current location.")
            }
          }
        }, 8000L)
      } catch (e: Exception) {
        if (!settled) {
          settled = true
          if (bestLastKnown != null) {
            resolveLocationWithGeocode(bestLastKnown, promise)
          } else {
            promise.reject("LOCATION_ERROR", e.message ?: "Failed to read device location.")
          }
        }
      }
    }
  }

  @SuppressLint("MissingPermission")
  private fun getBestLastKnownLocation(locationManager: LocationManager): Location? {
    val providers = listOf(
      LocationManager.GPS_PROVIDER,
      LocationManager.NETWORK_PROVIDER,
      LocationManager.PASSIVE_PROVIDER,
    )
    var best: Location? = null
    for (p in providers) {
      val loc = try {
        locationManager.getLastKnownLocation(p)
      } catch (_: Exception) {
        null
      } ?: continue
      if (best == null || loc.accuracy < best.accuracy) {
        best = loc
      }
    }
    return best
  }

  @Suppress("DEPRECATION")
  private fun resolveLocationWithGeocode(location: Location, promise: Promise) {
    executor.execute {
      val map = Arguments.createMap().apply {
        putDouble("latitude", location.latitude)
        putDouble("longitude", location.longitude)
        putDouble("accuracy", location.accuracy.toDouble())
      }

      try {
        if (Geocoder.isPresent()) {
          val geocoder = Geocoder(reactApplicationContext, Locale.getDefault())
          val addresses = geocoder.getFromLocation(location.latitude, location.longitude, 1)
          val addr = addresses?.firstOrNull()
          if (addr != null) {
            val city = addr.locality ?: addr.subAdminArea ?: addr.adminArea ?: ""
            val area = addr.subLocality ?: addr.thoroughfare ?: addr.featureName ?: ""
            val postalCode = addr.postalCode ?: ""
            val line = addr.getAddressLine(0) ?: ""
            map.putString("city", city)
            map.putString("area", area)
            map.putString("pincode", postalCode)
            map.putString("addressLine", line)
          }
        }
      } catch (_: Exception) {
        // Fallback cleanly to coordinates when platform Geocoder is unavailable
      }

      promise.resolve(map)
    }
  }
}
