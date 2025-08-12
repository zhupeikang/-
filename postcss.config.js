export default {
    plugins: {
        'postcss-normalize': {},
        autoprefixer: {
            overrideBrowserslist: [
                'last 2 versions',
                '> 1%',
                'not dead',
            ],
        },
        'postcss-preset-env': {
            stage: 3, // 使用 CSS 新特性的阶段（0-4）
            features: {
                'nesting-rules': true, // 支持嵌套规则
            },
        },
        'postcss-pxtorem': {
            rootValue: 37.5,
            propList: ['*'],
            minPixelValue: 2,
        },
        'cssnano': {},
    },
};
