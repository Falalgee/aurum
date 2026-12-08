tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'near-black': '#11100E',
        'on-near-black': '#F7F5F0',
        'warm-ivory': '#F7F5F0',
        'on-warm-ivory': '#11100E',
        'stone-grey': '#928E85',
        'on-stone-grey': '#11100E',
        'champagne-gold': '#C6A87C',
        'on-champagne-gold': '#11100E',
        'gold-hover': '#D4B993',
        'forest-green': '#15251E',
      },
      borderRadius: {
        'none': '0px', 'DEFAULT': '0px', 'sm': '0px', 'md': '0px',
        'lg': '0px', 'xl': '0px', 'full': '0px',
      },
      spacing: {
        'gutter-xs': '4px', 'gutter-sm': '8px', 'gutter-md': '16px',
        'gutter-lg': '24px', 'gutter-xl': '32px',
        'section-sm': '56px', 'section-lg': '88px', 'page-margin': '48px',
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'serif'],
        'headline': ['"Playfair Display"', 'serif'],
        'title': ['"Manrope"', 'sans-serif'],
        'body': ['"Manrope"', 'sans-serif'],
        'label': ['"Manrope"', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['64px', { lineHeight: '70px', letterSpacing: '-1.8px', fontWeight: '400' }],
        'display-xl-mobile': ['36px', { lineHeight: '42px', letterSpacing: '-0.8px', fontWeight: '400' }],
        'display-lg': ['44px', { lineHeight: '48px', letterSpacing: '-1.2px', fontWeight: '400' }],
        'display-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '-0.5px', fontWeight: '400' }],
        'headline-lg': ['32px', { lineHeight: '38px', letterSpacing: '-0.5px', fontWeight: '400' }],
        'headline-md': ['26px', { lineHeight: '32px', letterSpacing: '-0.2px', fontWeight: '400' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '-0.2px', fontWeight: '500' }],
        'title-md': ['15px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '600' }],
        'body-lg': ['17px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '400' }],
        'label-lg': ['12px', { lineHeight: '16px', letterSpacing: '1.6px', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '2.0px', fontWeight: '600' }],
      },
      transitionDuration: {
        'state-change': '200ms',
        'image-zoom': '700ms',
      },
      transitionTimingFunction: {
        'state-change': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'image-zoom': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fade-in 1s ease-out forwards',
      }
    },
  },
};
