import {NodePath, PluginItem} from "@babel/core";

/**
 * Создает Babel-плагин для удаления указанных JSX-атрибутов из кода.
 * Плагин полезен для удаления тестовых атрибутов (например, `data-testid`)
 * из production-сборки.
 *
 * @example
 * // Использование в конфигурации Babel:
 * {
 *   plugins: [
 *     [removeDataTestIdBabelPlugin, { props: ['data-testid', 'test-id'] }]
 *   ]
 * }
 *
 * @returns {PluginItem} Babel-плагин со следующими характеристиками:
 * - visitor: Обходит AST и удаляет все указанные JSX-атрибуты
 * - Принимает параметры через state.opts.props (массив строк с именами атрибутов)
 *
 * @description
 * Алгоритм работы плагина:
 * 1. Начинает обход с корня Program
 * 2. Для каждого JSX-идентификатора проверяет, совпадает ли его имя с forbiddenProps
 * 3. Если совпадение найдено - удаляет весь родительский JSX-атрибут
 *
 * Что такое JSX-идентификатор?
 *
 * У нас есть атрибут у элемента. Например вот такой
 * <div data-testid="example" />
 *
 * data-testid="example" - это JSXAttribute
 * data-testid - это JSXIdentifier
 * "example" — это JSXExpressionContainer или JSXText
 *
 * @typedef {Object} PluginItem
 * @property {Object} visitor - Объект с visitor-нодами для Babel
 */
export function removeDataTestIdBabelPlugin(): PluginItem {
    return {
        visitor: {
            Program (path, state) {
                const forbiddenProps = state.opts.props || [];

                path.traverse({
                    JSXIdentifier(current) {
                        const nodeName: string = current.node.name;

                        if (forbiddenProps.includes(nodeName)) {
                            current.parentPath.remove();
                        }
                    }
                })
            }
        }
    }
}