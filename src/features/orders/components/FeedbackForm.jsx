import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

function ChatBubblesIcon() {
  return (
    <View style={styles.bubblesWrap}>
      <View style={styles.bubbleBack}>
        <View style={styles.bubbleBackTail} />
      </View>
      <View style={styles.bubbleFront}>
        <View style={styles.bubbleFrontTail} />
      </View>
    </View>
  );
}

const FeedbackForm = ({
  rating = 0,
  onChangeRating,
  comment = '',
  onChangeComment,
  onSubmit,
  onClose,
  isSubmitting = false,
  submitError = null,
  isSubmitted = false,
}) => (
  <View style={styles.sheet}>
    <View style={styles.dragBar} />

    {onClose ? (
      <Pressable
        onPress={onClose}
        hitSlop={10}
        style={styles.closeBtn}
        accessibilityRole="button"
        accessibilityLabel="Close feedback sheet"
      >
        <Text style={styles.closeText}>✕</Text>
      </Pressable>
    ) : null}

    <View style={styles.heroCenter}>
      <ChatBubblesIcon />
      <Text style={styles.title}>We Value Your Feedback!</Text>
      <Text style={styles.subtitle}>
        How was your order? We&apos;d love to hear your thoughts!
      </Text>

      <View style={styles.starsRow} accessibilityRole="radiogroup">
        {[1, 2, 3, 4, 5].map(star => {
          const selected = star <= rating;
          return (
            <Pressable
              key={star}
              onPress={() => onChangeRating?.(star)}
              hitSlop={8}
              style={styles.starBtn}
              accessibilityRole="radio"
              accessibilityLabel={`${star} ${star === 1 ? 'star' : 'stars'}`}
              accessibilityState={{ checked: selected }}
            >
              <Text style={[styles.starGlyph, selected && styles.starSelected]}>
                {selected ? '★' : '☆'}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>

    <View style={styles.commentSection}>
      <Text style={styles.commentLabel}>Your Comment</Text>
      <TextInput
        value={comment}
        onChangeText={onChangeComment}
        placeholder="Tell us about your experience"
        placeholderTextColor="#687078"
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        style={styles.commentInput}
        accessibilityLabel="Your comment"
      />
    </View>

    {submitError ? (
      <Text style={styles.errorText} accessibilityRole="alert">
        {submitError}
      </Text>
    ) : null}

    {isSubmitted ? (
      <Text style={styles.successText} accessibilityLiveRegion="polite">
        Thank you! Your feedback has been submitted.
      </Text>
    ) : null}

    <Pressable
      onPress={onSubmit}
      disabled={isSubmitting}
      style={({ pressed }) => [
        styles.submitBtn,
        isSubmitting && styles.submitDisabled,
        pressed && !isSubmitting && styles.submitPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel="Submit feedback"
    >
      {isSubmitting ? (
        <ActivityIndicator size="small" color="#FFFFFF" />
      ) : (
        <Text style={styles.submitText}>Submit</Text>
      )}
    </Pressable>
  </View>
);

export const FeedbackModal = ({ visible, onClose, ...props }) => (
  <Modal
    visible={Boolean(visible)}
    transparent
    animationType="slide"
    onRequestClose={onClose}
  >
    <KeyboardAvoidingView
      style={styles.modalOverlay}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Pressable style={styles.modalBackdrop} onPress={onClose} />
      <FeedbackForm {...props} onClose={onClose} />
    </KeyboardAvoidingView>
  </Modal>
);

export default FeedbackForm;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalBackdrop: {
    flex: 1,
  },
  sheet: {
    backgroundColor: '#FFF5EF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 24,
  },
  dragBar: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D5D8DC',
    alignSelf: 'center',
    marginBottom: 4,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#B8BFC7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 13,
    color: '#30343A',
  },
  heroCenter: {
    alignItems: 'center',
    marginTop: 2,
  },
  bubblesWrap: {
    width: 46,
    height: 40,
  },
  bubbleBack: {
    position: 'absolute',
    right: 2,
    top: 2,
    width: 28,
    height: 22,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#E8713A',
    backgroundColor: '#FFF5EF',
  },
  bubbleBackTail: {
    position: 'absolute',
    right: 4,
    bottom: -6,
    width: 7,
    height: 7,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#E8713A',
    backgroundColor: '#FFF5EF',
    transform: [{ rotate: '45deg' }],
  },
  bubbleFront: {
    position: 'absolute',
    left: 2,
    bottom: 5,
    width: 28,
    height: 22,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#E8713A',
    backgroundColor: '#FFF5EF',
  },
  bubbleFrontTail: {
    position: 'absolute',
    left: 4,
    bottom: -6,
    width: 7,
    height: 7,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#E8713A',
    backgroundColor: '#FFF5EF',
    transform: [{ rotate: '-45deg' }],
  },
  title: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: '600',
    color: '#1F242B',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 12.5,
    color: '#3F464E',
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    marginTop: 16,
  },
  starBtn: {
    padding: 2,
  },
  starGlyph: {
    fontSize: 32,
    lineHeight: 36,
    color: '#FF5846',
  },
  starSelected: {
    color: '#FF5846',
  },
  commentSection: {
    marginTop: 16,
  },
  commentLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F242B',
    marginBottom: 8,
  },
  commentInput: {
    minHeight: 92,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD2D9',
    backgroundColor: '#FFFBF8',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: '#1F242B',
  },
  errorText: {
    marginTop: 10,
    fontSize: 11,
    color: '#B42318',
  },
  successText: {
    marginTop: 10,
    fontSize: 11,
    color: '#1E7E48',
  },
  submitBtn: {
    marginTop: 18,
    height: 46,
    borderRadius: 8,
    backgroundColor: '#FF5846',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitPressed: {
    backgroundColor: '#E64B3A',
  },
  submitDisabled: {
    opacity: 0.65,
  },
  submitText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
