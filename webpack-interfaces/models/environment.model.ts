import {ModeType} from "../types/mode.type";
import {PlatformType} from "../types/platform.type";

/**
 * Переменные окружения.
 */
export interface Environment {
    /**
     * Режим сборки.
     */
    readonly mode?: ModeType;

    /**
     * Порт на котором будет запущена сборка.
     */
    readonly port?: number;

    /**
     * Необходимо открыть аналайзер?
     */
    readonly analyzer?: boolean;

    /**
     * Платформа, для которой необходимо выполнить сборку.
     */
    readonly platform?: PlatformType;
}