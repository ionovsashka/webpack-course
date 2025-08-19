import MiniCssExtractPlugin from "mini-css-extract-plugin";
import {BuildOptions} from "../models/build-options.model";
import {BuildConfigUtils} from "../utils/build-config.utils";
import ReactRefreshTypeScript from "react-refresh-typescript";
import {removeDataTestIdBabelPlugin} from "./babel/plugins/removeDataTestIdBabelPlugin";
import {PluginItem} from "@babel/core";
import {buildBabelLoader} from "./babel/buldBabelLoader";

/**
 * Возвращает массив лоадеров, которые использует приложение.
 */
export function buildLoaders(options: BuildOptions) {

    /**
     * Указываем, что для css-loader хотим включить
     * поддержку css модулей.
     */
    const cssLoaderWithModules = {
        loader: "css-loader",
        options: {
            modules: {
                /**
                 * Устанавливаем название классов в разных режимах сборки.
                 *
                 * В dev - путь до файла, название файла и название класса.
                 * В prod - первые 8 символов хэша.
                 *
                 * Сочетание модулей и такой конфигурации гарантирует изоляцию стилей
                 * при отсутствии БЭМ.
                 */
                localIdentName: BuildConfigUtils.isDev(options.mode) ? "[path][name]__[local]" : "[hash:base64:8]"
            },
        },
    }

    /**
     * Подключили лоадеры для корректной обработки css.
     *
     * Работа описана выше в примере.
     */
    const scssLoader = {
        test: /\.s[ac]ss$/i,
        use: [
            // js файлы обрабатываются style-loader и преобразуются в js строки
            // "style-loader",
            /*
                MiniCssExtractPlugin.loader позволяет извлекать CSS из JavaScript-бандлов в отдельные CSS-файлы
                вместо того, чтобы встраивать стили прямо в JS (как это делает style-loader)

                Преимущества:

                1) Позволяет выносить стили в отдельные файлы, улучшая производительность, путем параллельной загрузки CSS и JS)
                2) Уменьшает размер js-бандла
                3) Браузер может кэшировать css отдельно от js
                4) Предотвращает Flash of Unstyled Content (когда на доли секунд компоненты отображаются с деф.стилями), так как css загружается раньше js
                5) Поддержка HMR
             */
            BuildConfigUtils.isDev(options.mode) ? "style-loader" : MiniCssExtractPlugin.loader,
            // css файлы обрабатываются css-loader и преобразуются в commonjs
            cssLoaderWithModules,
            // scss файлы обрабатываются sass-loader и преобразуются в css
            "sass-loader",
        ],
    };

    const tsLoader = {
        /**
         * test - это правило, которое прописывается регулярным выражением.
         *
         * В test указываются файлы, к которым будет применен loader, указанный в use.
         */
        test: /\.tsx?$/,
        /**
         * use - какие лоадеры будут применяться к файлом с расширением, которое указано в test.
         *
         * Может быть как строка, так и массив строк.
         * Важно! Порядок загрузчиков в use имеет значение.
         *
         * Например при обработке scss файлов лоадеры нужно указывать в следующем порядке:
         * ['style-loader', 'css-loader', 'sass-loader']. Webpack идет с конца массива и порядок будет такой:
         * 1) scss файлы обрабатываются sass-loader и преобразуются в css.
         * 2) css файлы обрабатываются css-loader и преобразуются в commonjs.
         * 3) js файлы обрабатываются style-loader и преобразуются в js строки.
         */
        use: {
            loader: 'ts-loader',
            options: {
                /**
                 * Отключает проверку типов при сборке.
                 *
                 * Позволяет ускорить сборку.
                 */
                transpileOnly: options.mode === "development",
                /**
                 * Позволяет добавлять кастомные трасформации typescript кода.
                 */
                getCustomTransformers: () => ({
                    /**
                     * Добавляет кастомные трансформации перед компиляцией.
                     */
                    before: [
                        /**
                         * В dev-режиме добавляем трансформацию для поддержки быстрого обновления
                         * react компонентов. Без этого HMR работал бы, но React-компоненты
                         * пришлось бы перезагружать вручную (с потерей state).
                         */
                        options.mode === "development" && ReactRefreshTypeScript()
                    ].filter(Boolean),
                }),
            }
        },
        /**
         * Исключает папку node_modules при проверке.
         */
        exclude: /node_modules/,
    };

    /**
     * Лоадер для работы с ассетами. Позволяет корректно обрабатывать
     * любые форматы изображений.
     */
    const assetLoader = {
        test: /\.(png|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
    }

    /**
     * Лоадер для работы с svg. Позволяет работать с svg как с компонентами,
     * то есть прокидывать внутрь различные параметры типа fill, width, и так далее.
     */
    const svgrLoader = {
        test: /\.svg$/i,
        issuer: /\.[jt]sx?$/,
        use: [{
            loader: '@svgr/webpack',
            options: {
                /**
                 * Данные параметр позволяет работать с svg как с иконками.
                 *
                 * В нашем случае, позволяет корректно масштабировать иконку.
                 */
                icon: true,
                svgoConfig: {
                    plugins: [
                        /**
                         * С помощью данного плагина задавать цвета иконок можно с помощью
                         * свойство color, а не с помощью fill и stroke.
                         *
                         * Помимо этого эта штука полезна для случая, когда svg состоит из большого
                         * количества path. Чтобы не задавать стили для каждого path, можно применить этот плагин и каждый
                         * path в svg будет брать цвет от родителя, то есть от самой svg.
                         */
                        {
                            name: "convertColors",
                            params: {
                                currentColor: true,
                            }
                        }
                    ]
                }
            }
        }],
    };


    return [
        scssLoader,
        //При использовании babel-loader c preset-typescript необходимость в ts-loader отпадает.
        // tsLoader,
        assetLoader,
        svgrLoader,
        buildBabelLoader(options),
    ]
}