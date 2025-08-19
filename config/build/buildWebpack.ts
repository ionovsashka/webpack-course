/**
 * Без данного импорта ts ругается на поле devServer.
 */
import type { Configuration as DevServerConfiguration } from "webpack-dev-server";
import webpack from "webpack";
import {buildDevServer} from "./buildDevServer";
import {buildLoaders} from "./buildLoaders";
import {buildPlugins} from "./buildPlugins";
import {buildResolvers} from "./buildResolvers";
import {BuildOptions} from "../models/build-options.model";
import {BuildConfigUtils} from "../utils/build-config.utils";

/**
 * Главная функция, которая собирает в себе все кусочки сборки.
 *
 * @param options Опции, необходимые для конфигурации сборки.
 */
export function buildWebpack(options: BuildOptions): webpack.Configuration {
    return {
        /**
         * Режим сборки.
         * Есть development и production.
         *
         * Отличаются скоростью сборки и качеством.
         * Например в development сборке есть моменты, которые не требуются в production сборке.
         * Это может быть вспомогательный код, комментарии для лучшей читаемости и так далее.
         *
         * В это время для production код будет максимально сжат и оптимизирован. Из него будет удалено все лишнее.
         */
        mode: options.mode || "development",
        /**
         * entry - точка входа в наше приложение.
         *
         * С помощью path.resolve склеиваем пути.
         *
         * __dirname - текущая папка в которой находится webpack.config.js.
         *
         * В итоге получается "webpack" + "src" + "index.tsx".
         * resolve сам добавляет / и получается корректный путь.
         */
        entry: options.paths.entry,
        /**
         * Точек входа в приложение может быть как одна, так и несколько.
         *
         * Если возникает потребность за 1 сборку пройтись сразу по нескольким файлам,
         * то следует использовать такую запись.
         *
         * В реальности такая потребность возникает очень редко. Поэтому используется подход
         * просто с записью в строку.
         */
        // entry: {
        //     /**
        //      * В результате в папке dist получим файлы firstEntry.js и secondEntry.js,
        //      * в которых будут собраны соответственно файлы index.js и index2.js.
        //      */
        //     firstEntry: path.resolve(__dirname, "src", "index.js"),
        //     secondEntry: path.resolve(__dirname, "src", "index2.js"),
        // }
        /**
         * output - точка, в которую будет попадать наша сборка.
         */
        output: {
            /**
             * В path мы прописываем папку в которую будет попадать сборка.
             */
            path: options.paths.output,
            /**
             * В filename мы прописываем название js-файла, в котором будет весь собранный код.
             *
             * В filename не всегда удобно указывать статичный filename.
             * На помощь приходит следующий функционал из документации.
             *
             * {@link https://webpack.js.org/configuration/output/#template-strings}
             *
             * Вот несколько примеров:
             * [name].js - берет название из entry (по умолчанию main)
             * [contenthash].js - берет хэш от содержимого файла и добавляет в название.
             *
             * Данные шаблоны можно комбинировать и получать относительно читаемые и уникальные названия.
             * [name][contenthash].js
             */
            filename: "[name].[contenthash].js",
            /**
             * clean - позволяет решить проблему с тем, что из папки со сборкой необходимо удалять старые сборки.
             *
             * При указании true webpack будет очищать папку для сборки перед выполнением этой самой сборки.
             */
            clean: true,
        },
        /**
         * plugins - массив всех плагинов, которые требуются для сборки.
         */
        plugins: buildPlugins(options),
        module: {
            rules: buildLoaders(options),
        },
        /**
         * Отвечает за настройки разрешения модулей (как Webpack ищет и подключает файлы при импортах).
         * Оно помогает указать, где искать модули, какие расширения файлов учитывать и как обрабатывать алиасы путей
         */
        resolve: buildResolvers(options),
        /**
         * Source-map позволяют нам легко отслеживать ошибки в коде сборки.
         *
         * Например, у нас есть 3 файла a.js, b.js и c.js, которые при сборке собираются все в один файл bundle.js.
         * Если, например в b.js произошла ошибка, то в консоле ошибка будет указывать, что она произошла в bundle.js,
         * что не очень удобно для отладки. При использовании Source Map в консоле будет ошибка
         *
         * Взято как пример
         * Uncaught ReferenceError: cosnole is not defined
         *    at HTMLButtonElement.printMe (b.js:2)
         *
         * То есть теперь мы видим в каком файле произошла ошибка.
         *
         * Также при дебаге кода и переходе в исходный код в консоли мы будем
         * видеть читаемый код. Такой же, как и в компоненте. Если отключить source-map,
         * то разобрать код будет намного сложнее.
         *
         * Список https://webpack.js.org/configuration/devtool/
         */
        devtool: 'inline-source-map',
        devServer: BuildConfigUtils.isDev(options.mode) ? buildDevServer(options) : undefined
    }
}