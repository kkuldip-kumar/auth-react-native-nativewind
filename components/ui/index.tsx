import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  TextInputProps,
} from 'react-native';

// ─── Button ────────────────────────────────────────────────────────────────
type ButtonProps = {
  onPress?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
};

export const Button: React.FC<ButtonProps> = ({
  onPress,
  children,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
}) => {
  const bg = {
    primary: '#2563EB',
    secondary: '#E5E7EB',
    outline: 'transparent',
    danger: '#DC2626',
  }[variant];

  const textColor = variant === 'secondary' ? '#1F2937' : variant === 'outline' ? '#2563EB' : '#fff';

  const paddingV = size === 'sm' ? 8 : size === 'lg' ? 16 : 12;
  const paddingH = size === 'sm' ? 12 : size === 'lg' ? 24 : 16;

  return (
<TouchableOpacity
  onPress={onPress}
  disabled={disabled || loading}
  className={`
    flex-row items-center justify-center rounded-lg
    ${variant === 'primary' ? 'bg-blue-600' : ''}
    ${variant === 'secondary' ? 'bg-gray-200' : ''}
    ${variant === 'outline' ? 'border-2 border-blue-600 bg-transparent' : ''}
    ${variant === 'danger' ? 'bg-red-600' : ''}
    ${size === 'sm' ? 'px-3 py-2' : ''}
    ${size === 'md' ? 'px-4 py-3' : ''}
    ${size === 'lg' ? 'px-6 py-4 w-full' : ''}
    ${disabled || loading ? 'opacity-50' : ''}
  `}
>
  {loading && (
    <ActivityIndicator
      color={
        variant === 'secondary'
          ? '#1F2937'
          : variant === 'outline'
          ? '#2563EB'
          : '#fff'
      }
      style={{ marginRight: 8 }}
    />
  )}

  <Text
    className={`
      font-semibold text-[15px]
      ${
        variant === 'secondary'
          ? 'text-gray-800'
          : variant === 'outline'
          ? 'text-blue-600'
          : 'text-white'
      }
    `}
  >
    {children}
  </Text>
</TouchableOpacity>
  );
};

// ─── Card ──────────────────────────────────────────────────────────────────
export const Card: React.FC<{
  children: React.ReactNode;
  onPress?: () => void;
  style?: object;
}> = ({ children, onPress, style }) => {
  const content = (
<View className="bg-white rounded-xl p-4 shadow-sm">
  {children}
</View>
  );
  return onPress ? (
    <TouchableOpacity onPress={onPress}>{content}</TouchableOpacity>
  ) : (
    content
  );
};

// ─── Input ─────────────────────────────────────────────────────────────────
type InputProps = TextInputProps & {
  label?: string;
  error?: string;
};

export const Input = React.forwardRef<TextInput, InputProps>(
  ({ label, error, ...props }, ref) => (
    <View className="mb-4">
    {label && (
      <Text className="mb-1.5 font-semibold text-gray-700">
        {label}
      </Text>
    )}
  
    <TextInput
      className={`
        bg-gray-100 rounded-lg px-4 py-3 text-[15px] text-gray-900
        ${error ? 'border border-red-500' : ''}
      `}
      placeholderTextColor="#9CA3AF"
      {...props}
    />
  
    {error && (
      <Text className="mt-1 text-xs text-red-500">
        {error}
      </Text>
    )}
  </View>
  )
);

// ─── Badge ─────────────────────────────────────────────────────────────────
type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger';

export const Badge: React.FC<{ label: string; variant?: BadgeVariant }> = ({
  label,
  variant = 'primary',
}) => {
  const bg = {
    primary: '#DBEAFE',
    success: '#D1FAE5',
    warning: '#FEF3C7',
    danger: '#FEE2E2',
  }[variant];
  const color = {
    primary: '#1D4ED8',
    success: '#065F46',
    warning: '#92400E',
    danger: '#991B1B',
  }[variant];

  return (
<View
  className={`
    self-start rounded-full px-2 py-1
    ${variant === 'primary' ? 'bg-blue-100' : ''}
    ${variant === 'success' ? 'bg-green-100' : ''}
    ${variant === 'warning' ? 'bg-yellow-100' : ''}
    ${variant === 'danger' ? 'bg-red-100' : ''}
  `}
>
  <Text
    className={`
      text-[11px] font-bold
      ${variant === 'primary' ? 'text-blue-700' : ''}
      ${variant === 'success' ? 'text-green-800' : ''}
      ${variant === 'warning' ? 'text-yellow-800' : ''}
      ${variant === 'danger' ? 'text-red-800' : ''}
    `}
  >
    {label}
  </Text>
</View>
  );
};

// ─── Loader ────────────────────────────────────────────────────────────────
export const Loader: React.FC<{ color?: string }> = ({ color = '#2563EB' }) => (
<View className="flex-1 items-center justify-center">
  <ActivityIndicator size="large" color={color} />
</View>
);

// ─── Empty ─────────────────────────────────────────────────────────────────
export const Empty: React.FC<{ title: string; description: string }> = ({
  title,
  description,
}) => (
<View className="flex-1 items-center justify-center p-8">
  <Text className="mb-2 text-xl font-bold text-gray-900">
    {title}
  </Text>

  <Text className="text-center text-sm text-gray-500">
    {description}
  </Text>
</View>
);
