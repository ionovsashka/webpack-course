import HtmlWebpackPlugin from "html-webpack-plugin";
import path from "path";
import webpack, { DefinePlugin } from "webpack";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import {BuildOptions} from "../models/build-options.model";
import {BuildConfigUtils} from "../utils/build-config.utils";
import {BundleAnalyzerPlugin} from "webpack-bundle-analyzer";
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import CopyPlugin from "copy-webpack-plugin";

/**
 * Возвращает массив плагинов, которые использует приложение.
 */
export function buildPlugins(options: BuildOptions) {
    const isDev: boolean = BuildConfigUtils.isDev(options.mode);
    const isProd: boolean = BuildConfigUtils.isProd(options.mode);

    const plugins: any[] = [
        new HtmlWebpackPlugin({
            /**
             * Путь до "главного" html файла, который будет использоваться в качестве шаблона.
             *
             * В большинстве библиотек и фреймворков - это index.html
             */
            template: options.paths.html,
            /**
             * Путь до favicon нашего приложения.
             *
             * При сборке самостоятельно в index.html добавляет link с указанием favicon.
             */
            favicon: path.resolve(options.paths.public, "favicon.ico"),
        }),
        /**
         * DefinePlugin в Webpack используется для создания глобальных констант,
         * которые можно подставлять в код на этапе сборки.
         *
         * То есть с помощью этого плагина мы можем получать доступ к переменным сборки
         * в коде нашего приложения.
         */
        new DefinePlugin({
            __PLATFORM__: JSON.stringify(options.platform),
            __ENV__: JSON.stringify(options.mode),
        }),
    ]

    if (isDev) {
        plugins.push(
            /**
             * ProgressPlugin - позволяет отображать прогресс сборки приложения.
             *
             * Данный плагин не рекомендуется использовать в prod сборки,
             * так как он может сильно замедлить сборку.
             */
            new webpack.ProgressPlugin({
                /**
                 * Можно получать данные о каждом этапе сборки приложения.
                 *
                 * Дополнительные опции можно посмотреть здесь.
                 * https://webpack.js.org/plugins/progress-plugin/
                 */
                handler: (percentage, message, ...args) => {
                    console.info(percentage, message, ...args);
                },
            })
        )
        plugins.push(
            /**
             * Плагин запускает проверку типов (tsc) в отдельном процессе (форке), что ускоряет сборку,
             * так как основной процесс Webpack не блокируется.
             *
             * Позволяет видеть ошибки TypeScript и ESLint прямо в браузере или терминале без полной пересборки проекта.
             *
             * Когда использовать?
             * - В больших проектах на TypeScript, где проверка типов занимает много времени.
             * - Если хотите параллельно проверять код с помощью tsc и eslint.
             * - Для ускорения работы Webpack Dev Server.
             */
            new ForkTsCheckerWebpackPlugin()
        )
        plugins.push(
            /**
             * Добавляет поддержку Fast Refresh (быстрого обновления) в React-приложениях.
             * Он позволяет мгновенно применять изменения в коде компонентов без потери их состояния (state)
             * и без полной перезагрузки страницы.
             */
            new ReactRefreshWebpackPlugin()
        )
    }

    if (isProd) {
        plugins.push(
            new MiniCssExtractPlugin({
                /**
                 * Название главного файла.
                 *
                 * contenthash:8 - возьмется только первые 8 символов от hash.
                 */
                filename: "css/[name].[contenthash:8].css",
                /**
                 * Название остальных файлов.
                 */
                chunkFilename: "css/[name].[contenthash:8].css"
            })
        )
        plugins.push(
            /**
             * Перемещает файлы при сборке приложение.
             *
             * В нашем случае, делает это только при prod-сборках.
             */
            new CopyPlugin({
                patterns: [
                    {
                        /**
                         * Из какой папки необходимо перенести файлы.
                         */
                        from: path.resolve(options.paths.public, "locales"),
                        /**
                         * В какую папку их необходимо перенести.
                         */
                        to: path.resolve(options.paths.output, "locales")
                    },
                ],
            }),
        )
    }

    if (options?.analyzer) {
        plugins.push(
            new BundleAnalyzerPlugin()
        )
    }

    return plugins;
}