/**
 * Объект с различными webpack-плагинами.
 */
import webpack from 'webpack';
/**
 * HtmlWebpackPlugin — это плагин для Webpack, который автоматически генерирует HTML-файл на основе шаблона,
 * вставляет туда ссылки на файлы (например, JavaScript и CSS), и сохраняет его в указанной директории (в нашем случае это build).
 */
import {Environment} from "./webpack-interfaces/models/environment.model";
import {buildWebpack} from "./config/build/buildWebpack";
import {BuildOptions} from "./config/models/build-options.model";
import {BuildPaths} from "./config/models/build-paths.model";
import path from "path";

/**
 * <h1>Переменные окружения.</h1>
 * С помощью переменных окружения можно динамически изменять те, или иные флаги.
 * Делается путем присвоения module.exports не объекта, а callback функции, которая принимает в себя
 * все переменные. С помощью переменных окружения можно передавать любые вещи, которые необходимо
 * сделать динамическими в рамках сборки.
 *
 * <h1>Tree Shaking.</h1>
 * Webpack понимает самостоятельно что нужно добавлять в сборку, а что нет.
 *
 * К примеру, вы написали функцию и не использовали ее. Webpack самостоятельно поймет,
 * что данную функцию не нужно добавлять в итоговую сборку.
 */
export default (env: Environment): webpack.Configuration => {
    const paths: BuildPaths = {
        entry: path.resolve(__dirname, "src", "index.tsx"),
        html: path.resolve(__dirname, "public", "index.html"),
        output: path.resolve(__dirname, "build"),
        src: path.resolve(__dirname, "src"),
        public: path.resolve(__dirname, "public"),
    }

    const options: BuildOptions = {
        mode: env.mode || "development",
        port: env.port,
        paths,
        analyzer: env.analyzer,
        platform: env.platform || "desktop",
    }

    return buildWebpack(options);
}