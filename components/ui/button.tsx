import * as React from 'react';
import { Text, Platform, Pressable, PressableProps } from 'react-native';
import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  cn(
    'group shrink-0 flex-row items-center justify-center gap-2 rounded-md shadow-none',
    Platform.select({
      web: "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive whitespace-nowrap outline-none transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    })
  ),
  {
    variants: {
      variant: {
        primary: cn(
          'bg-blue-600 active:bg-blue-700',
          Platform.select({ web: 'hover:bg-blue-700' })
        ),
        secondary: cn(
          'bg-green-600 active:bg-green-700',
          Platform.select({ web: 'hover:bg-green-700' })
        ),
        destructive: cn(
          'bg-red-600 active:bg-red-700',
          Platform.select({ web: 'hover:bg-red-700' })
        ),
        outline: cn(
          'border border-gray-400 bg-transparent active:bg-gray-100',
          Platform.select({ web: 'hover:bg-gray-200' })
        ),
        ghost: cn(
          'bg-transparent active:bg-gray-100',
          Platform.select({ web: 'hover:bg-gray-100' })
        ),
        link: 'bg-transparent',
      },
      size: {
        default: cn('h-12 px-5 rounded-lg'),
        sm: cn('h-10 px-3 rounded-md'),
        lg: cn('h-14 px-7 rounded-xl'),
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

const buttonTextVariants = cva(
  cn('text-center font-semibold', Platform.select({ web: 'transition-colors' })),
  {
    variants: {
      variant: {
        primary: 'text-white',
        secondary: 'text-white',
        destructive: 'text-white',
        outline: 'text-gray-700',
        ghost: 'text-gray-800',
        link: 'text-blue-600 underline',
      },
      size: {
        default: 'text-lg',
        sm: 'text-sm',
        lg: 'text-xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

type ButtonProps = Omit<PressableProps, 'ref'> &
  VariantProps<typeof buttonVariants> & {
    children?: React.ReactNode;
  };

const Button = React.forwardRef<React.ElementRef<typeof Pressable>, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <TextClassContext.Provider value={buttonTextVariants({ variant, size })}>
        <Pressable
          ref={ref}
          className={cn(
            props.disabled && 'opacity-50',
            buttonVariants({ variant, size }),
            className
          )}
          role="button"
          {...props}
        >
          {/* ✅ Ahora el texto usa los estilos de la variante */}
          <Text className={buttonTextVariants({ variant, size })}>{children}</Text>
        </Pressable>
      </TextClassContext.Provider>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };

