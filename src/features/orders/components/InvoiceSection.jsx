import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { normalizeOrderMode } from '../hooks/useOrders';

function formatMoney(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return '₹—';
  }
  return `₹${value.toLocaleString('en-IN')}`;
}

function DietIndicator({ isVeg = true }) {
  if (isVeg) {
    return (
      <View style={[styles.dietBox, styles.vegBox]}>
        <View style={styles.vegDot} />
      </View>
    );
  }
  return (
    <View style={[styles.dietBox, styles.nonVegBox]}>
      <View style={styles.nonVegTriangle} />
    </View>
  );
}

function DownloadReceiptIcon() {
  return (
    <View style={styles.receiptIcon}>
      <View style={styles.receiptLineTop} />
      <View style={styles.receiptLineMid} />
      <View style={styles.receiptLineBot} />
    </View>
  );
}

const InvoiceSection = ({
  items = [],
  invoice = null,
  mode = 'delivery',
  compactItemsOnly = false,
  headerTitle = 'Invoice Details',
  showHeader = false,
  showDownloadButton = false,
  isDownloading = false,
  onDownload,
  downloadError = null,
  downloadMessage = null,
}) => {
  const normalizedMode = normalizeOrderMode(mode);
  const safeItems = Array.isArray(items) ? items : [];
  const hasInvoice = invoice && typeof invoice === 'object';

  const itemTotal = hasInvoice ? invoice.itemTotal : null;
  const discount = hasInvoice ? Number(invoice.discount || 0) : null;
  const deliveryCharge = hasInvoice ? invoice.deliveryCharge : null;
  const packagingCharge = hasInvoice ? invoice.packagingCharge : null;
  const taxes = hasInvoice ? invoice.taxes : null;
  const totalCost = hasInvoice ? invoice.totalCost : null;
  const paymentMethod = hasInvoice ? invoice.paymentMethod : null;

  const showDeliveryLine =
    normalizedMode === 'delivery' ||
    (typeof deliveryCharge === 'number' && deliveryCharge > 0);

  return (
    <View style={styles.wrapper}>
      {showHeader ? (
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>{headerTitle}</Text>
          {showDownloadButton ? (
            <Pressable
              onPress={onDownload}
              disabled={isDownloading}
              style={({ pressed }) => [
                styles.downloadBtn,
                pressed && styles.downloadBtnPressed,
                isDownloading && styles.downloadBtnDisabled,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Download invoice"
            >
              {isDownloading ? (
                <ActivityIndicator size="small" color="#1F242B" />
              ) : (
                <>
                  <DownloadReceiptIcon />
                  <Text style={styles.downloadBtnText}>Download</Text>
                </>
              )}
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {downloadError || downloadMessage ? (
        <Text
          style={[
            styles.downloadFeedback,
            downloadError ? styles.downloadFeedbackError : styles.downloadFeedbackOk,
          ]}
        >
          {downloadError || downloadMessage}
        </Text>
      ) : null}

      <View style={styles.card}>
        {safeItems.length > 0 ? (
          <View style={styles.itemsList}>
            {safeItems.map((item, index) => {
              const qty = Number(item.quantity || 1);
              const lineTotal =
                typeof item.totalPrice === 'number'
                  ? item.totalPrice
                  : typeof item.price === 'number'
                  ? item.price * qty
                  : null;
              const customisation =
                item.customisationFull || item.customisationShort || '';

              return (
                <View
                  key={item.id || `${item.name}-${index}`}
                  style={styles.itemRow}
                >
                  <View style={styles.itemLeft}>
                    <DietIndicator isVeg={item.isVeg !== false} />
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemTitle}>
                        {item.name} x {qty}
                      </Text>
                      {customisation ? (
                        <Text style={styles.itemSub}>{customisation}</Text>
                      ) : null}
                    </View>
                  </View>
                  <Text style={styles.itemPrice}>{formatMoney(lineTotal)}</Text>
                </View>
              );
            })}
          </View>
        ) : (
          <Text style={styles.emptyItemsText}>Order items unavailable</Text>
        )}

        {!compactItemsOnly ? (
          <>
            <View style={styles.dashedDivider} />

            {hasInvoice ? (
              <View style={styles.breakdown}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Item total</Text>
                  <Text style={styles.summaryValue}>
                    {formatMoney(itemTotal)}
                  </Text>
                </View>

                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Discount</Text>
                  <Text style={styles.discountValue}>
                    {typeof discount === 'number' && discount > 0
                      ? `- ${formatMoney(discount)}`
                      : '₹0'}
                  </Text>
                </View>

                {showDeliveryLine ? (
                  <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Delivery Charge</Text>
                    <Text style={styles.summaryValue}>
                      {formatMoney(deliveryCharge)}
                    </Text>
                  </View>
                ) : null}

                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Packaging Charge</Text>
                  <Text style={styles.summaryValue}>
                    {formatMoney(packagingCharge)}
                  </Text>
                </View>

                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Taxes</Text>
                  <Text style={styles.summaryValue}>{formatMoney(taxes)}</Text>
                </View>

                <View style={styles.dashedDividerCompact} />

                <View style={styles.summaryRow}>
                  <Text style={styles.totalLabel}>Total Cost</Text>
                  <Text style={styles.totalValue}>
                    {formatMoney(totalCost)}
                  </Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Paid Via</Text>
                  <Text style={styles.paymentMethodText}>
                    {paymentMethod || 'Payment information unavailable'}
                  </Text>
                </View>
              </View>
            ) : (
              <Text style={styles.emptyItemsText}>
                Invoice and payment information unavailable.
              </Text>
            )}
          </>
        ) : null}
      </View>
    </View>
  );
};

export default InvoiceSection;

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F242B',
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D8DEE4',
    backgroundColor: '#FFF9F5',
  },
  downloadBtnPressed: {
    backgroundColor: '#FFEFEA',
  },
  downloadBtnDisabled: {
    opacity: 0.6,
  },
  receiptIcon: {
    width: 12,
    height: 14,
    borderWidth: 1.2,
    borderColor: '#1F242B',
    borderRadius: 2,
    paddingHorizontal: 2,
    justifyContent: 'space-evenly',
  },
  receiptLineTop: {
    height: 1.2,
    backgroundColor: '#1F242B',
  },
  receiptLineMid: {
    height: 1.2,
    backgroundColor: '#1F242B',
  },
  receiptLineBot: {
    height: 1.2,
    width: '65%',
    backgroundColor: '#1F242B',
  },
  downloadBtnText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1F242B',
  },
  downloadFeedback: {
    fontSize: 11,
  },
  downloadFeedbackError: {
    color: '#B42318',
  },
  downloadFeedbackOk: {
    color: '#1E7E48',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    padding: 14,
  },
  itemsList: {
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  itemLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  dietBox: {
    width: 13,
    height: 13,
    borderRadius: 2.5,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  vegBox: {
    borderColor: '#1D8A4E',
  },
  vegDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1D8A4E',
  },
  nonVegBox: {
    borderColor: '#D93838',
  },
  nonVegTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 3.5,
    borderRightWidth: 3.5,
    borderBottomWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#D93838',
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1F242B',
  },
  itemSub: {
    marginTop: 2,
    fontSize: 10,
    color: '#8A929A',
  },
  itemPrice: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1F242B',
  },
  emptyItemsText: {
    fontSize: 11,
    color: '#687078',
    textAlign: 'center',
    paddingVertical: 6,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E5E8EC',
    marginVertical: 10,
  },
  dashedDivider: {
    height: 1,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E1E6EB',
    marginVertical: 12,
  },
  dashedDividerCompact: {
    height: 1,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E1E6EB',
    marginVertical: 6,
  },
  breakdown: {
    gap: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#52606A',
  },
  summaryValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1F242B',
  },
  discountValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2F7CF6',
  },
  totalLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1F242B',
  },
  totalValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1F242B',
  },
  paymentMethodText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F242B',
  },
});
