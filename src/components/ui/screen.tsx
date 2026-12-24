import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { Spacing } from '@/constants/theme';
import { ContentWidth, useResponsive, type ContentWidthKey } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  /** max content width, centered on large screens. narrow = forms/profile, medium = reading, wide = dashboards/grids */
  width?: ContentWidthKey;
  edges?: Edge[];
  refreshing?: boolean;
  onRefresh?: () => void;
  /** sticky bottom area on mobile (e.g. a CTA). On wide screens it renders inline after the content. */
  footer?: ReactNode;
  contentStyle?: ViewStyle;
};

/** Page wrapper: background, safe area, keyboard avoiding, responsive max width, scroll / refresh / footer. */
export function Screen({
  children,
  scroll = true,
  padded = true,
  width = 'medium',
  edges = ['bottom'],
  refreshing,
  onRefresh,
  footer,
  contentStyle,
}: Props) {
  const { colors } = useTheme();
  const { isWide, gutter } = useResponsive();
  const maxWidth = width === 'full' ? undefined : ContentWidth[width];
  const stickyFooter = footer && !isWide;

  const body = (
    <View style={[styles.content, { maxWidth }, padded && { padding: gutter, gap: Spacing.lg }, contentStyle]}>
      {children}
      {footer && isWide ? <View style={styles.inlineFooter}>{footer}</View> : null}
    </View>
  );

  return (
    <SafeAreaView edges={edges} style={[styles.flex, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {scroll ? (
          <ScrollView
            style={styles.flex}
            contentContainerStyle={styles.grow}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              onRefresh ? <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} /> : undefined
            }>
            {body}
          </ScrollView>
        ) : (
          <View style={styles.flex}>{body}</View>
        )}
        {stickyFooter ? (
          <View style={[styles.footer, { borderTopColor: colors.border, backgroundColor: colors.surface }]}>
            {footer}
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  grow: { flexGrow: 1 },
  content: { flexGrow: 1, width: '100%', alignSelf: 'center' },
  inlineFooter: { alignSelf: 'flex-start', minWidth: 280 },
  footer: { padding: Spacing.lg, borderTopWidth: StyleSheet.hairlineWidth },
});
