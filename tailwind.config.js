
import preset from './vendor/filament/filament/tailwind.config.preset'

export default {
    presets: [preset],
    
    content: [
        './app/Filament/**/*.php',
        './app/Filament/**/*.blade.php',
        './resources/views/**/*.blade.php',
        './resources/views/**/*.php',
        './vendor/filament/**/*.blade.php',
    ],

    safelist: [
        'bg-green-400',
        'bg-red-400',
        'bg-gray-400',
        'bg-yellow-400',
        'bg-blue-400',

        'bg-green-50',
        'bg-red-50',
        'bg-yellow-50',
        'bg-blue-50',

        'text-green-600',
        'text-red-600',
        'text-yellow-600',
        'text-blue-600',
    ],

    theme: {
        extend: {},
    },

    plugins: [],
};