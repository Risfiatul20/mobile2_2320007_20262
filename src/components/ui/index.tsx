import { Ionicons } from "@expo/vector-icons";
import type { ReactNode } from "react";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  fonts,
  hardShadow,
  palette,
  radius,
  softShadow,
  space,
  textStyles,
} from "@/src/theme";

export type IconName = React.ComponentProps<typeof Ionicons>["name"];

type TextVariant = keyof typeof textStyles;

interface AppTextProps extends TextProps {
  variant?: TextVariant;
  color?: string;
  align?: TextStyle["textAlign"];
}

export function AppText({
  variant = "body",
  color,
  align,
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      {...props}
      style={[
        textStyles[variant],
        color ? { color } : null,
        align ? { textAlign: align } : null,
        style,
      ]}
    />
  );
}

interface PageProps {
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  scroll?: boolean;
}

export function Page({
  children,
  contentContainerStyle,
  style,
  scroll = true,
}: PageProps) {
  return (
    <SafeAreaView style={[styles.page, style]} edges={["top"]}>
      {scroll ? (
        <ScrollView
          style={styles.pageScroll}
          contentContainerStyle={[styles.pageContent, contentContainerStyle]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.pageContent, styles.pageContentFlex, contentContainerStyle]}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}

export function BrandBar({ right }: { right?: ReactNode }) {
  return (
    <View style={styles.brandBar}>
      <View style={styles.brandLockup}>
        <View style={styles.brandMark}>
          <Text style={styles.brandMarkText}>R</Text>
        </View>
        <View>
          <AppText variant="label" color={palette.ink} style={styles.brandName}>
            Risfiatul / Mobile 2
          </AppText>
          <AppText variant="mono" style={styles.brandSub}>
            Operasional toko
          </AppText>
        </View>
      </View>
      {right}
    </View>
  );
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  right?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  right,
  style,
}: PageHeaderProps) {
  return (
    <View style={[styles.pageHeader, style]}>
      <View style={styles.eyebrowRow}>
        <View style={styles.eyebrowRule} />
        <AppText variant="label">{eyebrow}</AppText>
      </View>
      <View style={styles.pageHeaderRow}>
        <View style={styles.pageHeaderCopy}>
          <AppText variant="display">{title}</AppText>
          {description ? (
            <AppText variant="subtitle" style={styles.pageHeaderDescription}>
              {description}
            </AppText>
          ) : null}
        </View>
        {right}
      </View>
    </View>
  );
}

interface SectionHeaderProps {
  index?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({
  index,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionHeaderCopy}>
        <View style={styles.sectionIndexRow}>
          {index ? (
            <AppText variant="label" color={palette.accent}>
              {index}
            </AppText>
          ) : null}
          <View style={styles.sectionRule} />
        </View>
        <AppText variant="heading">{title}</AppText>
        {description ? (
          <AppText variant="caption" style={styles.sectionDescription}>
            {description}
          </AppText>
        ) : null}
      </View>
      {action}
    </View>
  );
}

type CardTone = "surface" | "paper" | "ink" | "accent" | "forest";

interface CardProps {
  children: ReactNode;
  tone?: CardTone;
  hard?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Card({ children, tone = "surface", hard = true, style }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        toneStyles[tone],
        hard ? hardShadow : softShadow,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const toneStyles = StyleSheet.create({
  surface: { backgroundColor: palette.surface },
  paper: { backgroundColor: palette.paperDeep },
  ink: { backgroundColor: palette.ink },
  accent: { backgroundColor: palette.accentSoft },
  forest: { backgroundColor: palette.forestSoft },
});

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "md" | "sm";

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  iconLeft?: IconName;
  iconRight?: IconName;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}

const buttonTone: Record<ButtonVariant, { background: string; border: string; text: string }> = {
  primary: { background: palette.accent, border: palette.ink, text: palette.surface },
  secondary: { background: palette.surface, border: palette.ink, text: palette.ink },
  ghost: { background: "transparent", border: palette.line, text: palette.ink },
  danger: { background: palette.dangerSoft, border: palette.danger, text: palette.danger },
};

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  iconLeft,
  iconRight,
  fullWidth = true,
  style,
}: ButtonProps) {
  const tone = buttonTone[variant];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        size === "sm" && styles.buttonSmall,
        variant !== "ghost" && hardShadow,
        {
          backgroundColor: tone.background,
          borderColor: tone.border,
        },
        fullWidth ? styles.buttonFull : styles.buttonInline,
        pressed && !isDisabled && styles.buttonPressed,
        isDisabled && styles.buttonDisabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={tone.text} />
      ) : (
        <>
          {iconLeft ? <Ionicons name={iconLeft} size={18} color={tone.text} /> : null}
          <AppText variant="button" color={tone.text}>
            {label}
          </AppText>
          {iconRight ? <Ionicons name={iconRight} size={18} color={tone.text} /> : null}
        </>
      )}
    </Pressable>
  );
}

interface FieldProps extends TextInputProps {
  label?: string;
  icon?: IconName;
  rightAccessory?: ReactNode;
  hint?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export function Field({
  label,
  icon,
  rightAccessory,
  hint,
  error,
  containerStyle,
  style,
  placeholderTextColor = palette.muted,
  onFocus,
  onBlur,
  ...props
}: FieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.fieldGroup, containerStyle]}>
      {label ? (
        <AppText variant="label" style={styles.fieldLabel}>
          {label}
        </AppText>
      ) : null}
      <View
        style={[
          styles.fieldShell,
          focused && styles.fieldShellFocused,
          error ? styles.fieldShellError : null,
        ]}
      >
        {icon ? (
          <Ionicons
            name={icon}
            size={18}
            color={focused ? palette.accent : palette.muted}
          />
        ) : null}
        <TextInput
          {...props}
          style={[styles.fieldInput, style]}
          placeholderTextColor={placeholderTextColor}
          selectionColor={palette.accent}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
        />
        {rightAccessory ? <View style={styles.fieldAccessory}>{rightAccessory}</View> : null}
      </View>
      {error ? (
        <AppText variant="caption" color={palette.danger} style={styles.fieldMessage}>
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="caption" style={styles.fieldMessage}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

interface TagProps {
  label: string;
  tone?: "neutral" | "accent" | "forest" | "gold" | "danger";
  icon?: IconName;
}

const tagTones = {
  neutral: { background: palette.surfaceAlt, border: palette.line, text: palette.inkSoft },
  accent: { background: palette.accentSoft, border: palette.accent, text: palette.accent },
  forest: { background: palette.forestSoft, border: palette.forest, text: palette.forest },
  gold: { background: palette.goldSoft, border: palette.gold, text: palette.ink },
  danger: { background: palette.dangerSoft, border: palette.danger, text: palette.danger },
};

export function Tag({ label, tone = "neutral", icon }: TagProps) {
  const colors = tagTones[tone];
  return (
    <View
      style={[
        styles.tag,
        { backgroundColor: colors.background, borderColor: colors.border },
      ]}
    >
      {icon ? <Ionicons name={icon} size={12} color={colors.text} /> : null}
      <AppText variant="label" color={colors.text} style={styles.tagText}>
        {label}
      </AppText>
    </View>
  );
}

interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon: IconName;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <View style={styles.segmentWrap}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(option.value)}
            style={[styles.segmentButton, active && styles.segmentButtonActive]}
          >
            <Ionicons
              name={option.icon}
              size={15}
              color={active ? palette.surface : palette.muted}
            />
            <AppText
              variant="label"
              color={active ? palette.surface : palette.muted}
              style={styles.segmentLabel}
            >
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Rule({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.rule, style]} />;
}

export function PasswordToggle({
  visible,
  onPress,
}: {
  visible: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
      hitSlop={8}
      onPress={onPress}
      style={styles.passwordToggle}
    >
      <Ionicons
        name={visible ? "eye-off-outline" : "eye-outline"}
        size={18}
        color={palette.muted}
      />
    </Pressable>
  );
}

export function IconTile({
  icon,
  tone = "accent",
  size = 20,
}: {
  icon: IconName;
  tone?: "accent" | "forest" | "gold" | "neutral" | "danger";
  size?: number;
}) {
  const toneColor = {
    accent: { background: palette.accentSoft, border: palette.accent, icon: palette.accent },
    forest: { background: palette.forestSoft, border: palette.forest, icon: palette.forest },
    gold: { background: palette.goldSoft, border: palette.gold, icon: palette.ink },
    neutral: { background: palette.paperDeep, border: palette.line, icon: palette.inkSoft },
    danger: { background: palette.dangerSoft, border: palette.danger, icon: palette.danger },
  }[tone];

  return (
    <View
      style={[
        styles.iconTile,
        { backgroundColor: toneColor.background, borderColor: toneColor.border },
      ]}
    >
      <Ionicons name={icon} size={size} color={toneColor.icon} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: palette.paper,
  },
  pageScroll: {
    flex: 1,
  },
  pageContent: {
    paddingHorizontal: space.lg,
    paddingTop: space.md,
    paddingBottom: space.xxl,
    gap: space.md,
  },
  pageContentFlex: {
    flex: 1,
  },
  brandBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: space.md,
    borderBottomWidth: 1,
    borderBottomColor: palette.line,
  },
  brandLockup: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
  },
  brandMark: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: palette.accent,
    borderWidth: 1.5,
    borderColor: palette.ink,
    transform: [{ rotate: "-3deg" }],
  },
  brandMarkText: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 28,
    color: palette.surface,
  },
  brandName: {
    letterSpacing: 1.1,
  },
  brandSub: {
    fontSize: 9.5,
    lineHeight: 13,
    color: palette.muted,
  },
  pageHeader: {
    gap: space.sm,
    paddingTop: space.xs,
  },
  eyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs,
  },
  eyebrowRule: {
    width: 24,
    height: 2,
    backgroundColor: palette.accent,
  },
  pageHeaderRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: space.sm,
  },
  pageHeaderCopy: {
    flex: 1,
    gap: space.xs,
  },
  pageHeaderDescription: {
    maxWidth: 290,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: space.sm,
    paddingTop: space.xs,
  },
  sectionHeaderCopy: {
    flex: 1,
    gap: space.xxs,
  },
  sectionIndexRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs,
    marginBottom: 2,
  },
  sectionRule: {
    flex: 1,
    height: 1,
    backgroundColor: palette.line,
  },
  sectionDescription: {
    marginTop: 2,
  },
  card: {
    borderRadius: radius.md,
    padding: space.md,
    gap: space.sm,
  },
  button: {
    minHeight: 52,
    paddingHorizontal: space.md,
    borderRadius: radius.sm,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space.xs,
  },
  buttonSmall: {
    minHeight: 40,
    paddingHorizontal: space.sm,
  },
  buttonFull: {
    width: "100%",
  },
  buttonInline: {
    alignSelf: "flex-start",
  },
  buttonPressed: {
    transform: [{ translateX: 2 }, { translateY: 2 }],
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    color: palette.inkSoft,
  },
  fieldShell: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    gap: space.xs,
    paddingHorizontal: space.sm,
    backgroundColor: palette.surfaceAlt,
    borderWidth: 1.5,
    borderColor: palette.line,
    borderRadius: radius.sm,
  },
  fieldShellFocused: {
    borderColor: palette.accent,
    backgroundColor: palette.surface,
  },
  fieldShellError: {
    borderColor: palette.danger,
  },
  fieldInput: {
    flex: 1,
    minHeight: 48,
    fontFamily: fonts.body,
    fontSize: 14,
    color: palette.ink,
    paddingVertical: 0,
  },
  fieldAccessory: {
    paddingLeft: 4,
  },
  fieldMessage: {
    marginTop: 1,
  },
  tag: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderWidth: 1,
    borderRadius: radius.xs,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 8.5,
    lineHeight: 11,
    letterSpacing: 0.9,
  },
  segmentWrap: {
    flexDirection: "row",
    gap: 3,
    padding: 3,
    backgroundColor: palette.paper,
    borderWidth: 1.5,
    borderColor: palette.ink,
    borderRadius: radius.sm,
  },
  segmentButton: {
    flex: 1,
    minHeight: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: radius.xs,
  },
  segmentButtonActive: {
    backgroundColor: palette.ink,
  },
  segmentLabel: {
    fontSize: 9,
    lineHeight: 12,
    letterSpacing: 0.8,
  },
  rule: {
    height: 1,
    backgroundColor: palette.line,
  },
  passwordToggle: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  iconTile: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderRadius: radius.sm,
  },
});
