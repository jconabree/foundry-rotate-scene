import { MODULE_ID, SETTINGS } from './constants.js';

const i18nKeys = (key) => ({
    name: `${MODULE_ID}.settings.${key}.name`,
    hint: `${MODULE_ID}.settings.${key}.hint`,
});

// `any`: fvtt-types only knows the `core` namespace for settings; module keys are registered here.
const register = (key, type, extra = {}) =>
    /** @type {any} */ (game.settings).register(MODULE_ID, key, {
        ...i18nKeys(key),
        scope: 'world',
        config: true,
        type,
        default: type.options.initial,
        ...extra,
    });

/**
 * Registers the module's world settings.
 * @param {{ onRotationChange: () => void }} options Called when a setting that affects rotation changes.
 */
export function registerSettings({ onRotationChange }) {
    const { BooleanField, NumberField } = foundry.data.fields;
    register(
        SETTINGS.ROTATION_DEGREES,
        new NumberField({ min: 0, max: 270, step: 90, initial: 0, nullable: false }),
        { onChange: () => onRotationChange() },
    );
    register(SETTINGS.ALL_SCENES, new BooleanField({ initial: false }), {
        onChange: () => onRotationChange(),
    });
    register(SETTINGS.APPLY_POSITIONS, new BooleanField({ initial: false }));
    register(SETTINGS.DEFAULT_ZOOM, new NumberField({ min: 0, initial: 0 }));
    register(SETTINGS.DEFAULT_X, new NumberField({ integer: true, initial: 0 }));
    register(SETTINGS.DEFAULT_Y, new NumberField({ integer: true, initial: 0 }));
}

/**
 * Reads any package's setting. The result is `any` because fvtt-types only knows registered
 * keys of `core`; the setting types here are declared at registration, not in the type registry.
 * @param {string} namespace
 * @param {string} key
 * @returns {any}
 */
export function readSetting(namespace, key) {
    const settings = /** @type {{ get: (ns: string, k: string) => unknown }} */ (
        /** @type {unknown} */ (game.settings)
    );
    return settings.get(namespace, key);
}

/**
 * @param {string} key
 * @returns {any} See `readSetting`.
 */
export function getSetting(key) {
    return readSetting(MODULE_ID, key);
}
