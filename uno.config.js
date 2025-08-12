import { defineConfig } from 'unocss'
import { presetUno } from 'unocss'
export default defineConfig({
    presets: [presetUno()],
    theme: {
        breakpoints: {
            sm: '375px',
            md: '640px',
        },
        keyframes: {
            'rotate-clockwise': '{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}'
        },
        animation: {
            'rotate-clockwise': 'rotate-clockwise 2s linear infinite'
        }
    }
})
