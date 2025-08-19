import type { Configuration as DevServerConfiguration } from "webpack-dev-server";
import {BuildOptions} from "../models/build-options.model";

/**
 * Функция, которая возвращает конфигурацию dev-сервера.
 */
export function buildDevServer(options: BuildOptions): DevServerConfiguration {
    return {
        /**
         * На каком порту будет разворачиваться наш dev-server.
         */
        port: options.port || 3000,
        /**
         * Нужно ли открывать вкладку после успешной сборки?
         */
        open: true,
        /**
         * Когда этот флаг включен (true), Dev Server будет перенаправлять все запросы (кроме запросов к API или статическим файлам)
         * на index.html.
         * Это позволяет клиентскому роутеру (React Router, Vue Router и т. д.) корректно обрабатывать URL.
         */
        historyApiFallback: true,
        /**
         * Включает Hot Module Replacement.
         *
         * Позволяет обновлять код в реальном времени без полной перезагрузки страницы.
         */
        hot: true,
    }
}