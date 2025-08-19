import {Environment} from "../../webpack-interfaces/models/environment.model";
import {BuildPaths} from "./build-paths.model";

export interface BuildOptions extends Environment {
    //region Fields

    /**
     * Пути, необходимые для конфигурации.
     */
    readonly paths: BuildPaths;

    //endregion
}