/**
 * Пути, необходимые для конфигурации.
 */
export interface BuildPaths {
    /**
     * Путь до главного tsx файла.
     *
     * В нашем случае - index.tsx.
     */
    entry: string;

    /**
     * Путь до главного html файла.
     *
     * У нас - index.html.
     */
    html: string;

    /**
     * Путь до точки, куда будет попадать наша сборка.
     */
    output: string;

    /**
     * Путь до папки с исходным кодом приложения.
     */
    src: string;

    /**
     * Путь до папки public.
     */
    public: string;
}