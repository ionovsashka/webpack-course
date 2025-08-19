import {ModeType} from "../../webpack-interfaces/types/mode.type";

/**
 * Утилиты для работы с конфигурацией приложения.
 */
export class BuildConfigUtils {
    //region Public static

    /**
     * Сборка запущена в режиме разработчика?
     *
     * @param mode Режим сборки.
     *
     * @return Да/Нет.
     */
    static isDev(mode: ModeType): boolean {
        return mode === "development";
    }

    /**
     * Сборка запущена в режиме prod?
     *
     * @param mode Режим сборки.
     *
     * @return Да/Нет.
     */
    static isProd(mode: ModeType): boolean {
        return mode === "production";
    }

    //endregion
}