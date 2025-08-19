import {BuildOptions} from "../../models/build-options.model";
import {PluginItem} from "@babel/core";
import {removeDataTestIdBabelPlugin} from "./plugins/removeDataTestIdBabelPlugin";

export function buildBabelLoader(options: BuildOptions) {
    const plugins: PluginItem[] = [];

    if (options.mode === "production") {
        plugins.push(
            [removeDataTestIdBabelPlugin, { props: ["data-testid"] }]
        )
    }

    return  {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
            loader: "babel-loader",
            options: {
                plugins,
                /**
                 * Пресеты необходимы для упрощения настройки Babel.
                 *
                 * Внутри них уже зашиты настройки для поддержки современного js-кода,
                 * поддержки react, ts и прочих технологий.
                 *
                 * Например preset-typescript под капотом подключает плагины и лоадеры для работы
                 * с ts.
                 * Пресеты можно передавать как в babel.config.json так и babelLoader.use.options
                 */
                presets: [
                    '@babel/preset-env',
                    "@babel/preset-typescript",
                    [
                        "@babel/preset-react",
                        {
                            /**
                             * Фикс для корректной работы dev-сервера.
                             */
                            runtime: options.mode === "development" ? "automatic" : "classic"
                        }
                    ]
                ]
            }
        }
    }
}