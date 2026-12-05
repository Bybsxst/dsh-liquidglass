/**
 * `settings.glass` dictionaries: the Liquid Glass settings row copy.
 * @module @deepseek-ai/dsh-client-ui-glass/client/locales
 */

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'glass.title': '液态玻璃材质',
  'glass.description': '把侧栏、正文与输入卡换成一层可调的玻璃；关闭后回到原来的不透明面板',
  'glass.enable': '启用液态玻璃',
  'glass.expand': '调整参数',
  'glass.collapse': '收起参数',
  'glass.lens.blur': '模糊',
  'glass.lens.saturation': '色彩饱和',
  'glass.lens.brightness': '亮度',
  'glass.lens.alpha': '染色浓度',
  'glass.lens.radius': '圆角',
  'glass.lens.specular': '边缘高光',
  'glass.lens.shadow': '投影',
  'glass.lens.refract': '折射光带',
  'glass.hint': '参数即时生效，写进这台设备的设置文档',
  'glass.reset': '恢复默认',
} satisfies Record<string, string>

/** The settings.glass namespace key union. */
export type GlassKey = keyof typeof zh


/** English dictionary, checked complete against the zh key set. */
export const en = {
  'glass.title': 'Liquid glass material',
  'glass.description': 'Turns the sidebar, reading pane, and composer into one tunable sheet of glass. Off restores the opaque surfaces',
  'glass.enable': 'Enable liquid glass',
  'glass.expand': 'Tune material',
  'glass.collapse': 'Hide settings',
  'glass.lens.blur': 'Blur',
  'glass.lens.saturation': 'Saturation',
  'glass.lens.brightness': 'Brightness',
  'glass.lens.alpha': 'Tint',
  'glass.lens.radius': 'Corner radius',
  'glass.lens.specular': 'Edge highlight',
  'glass.lens.shadow': 'Shadow',
  'glass.lens.refract': 'Refraction band',
  'glass.hint': 'Changes apply immediately and persist in this device settings document',
  'glass.reset': 'Reset',
} satisfies Record<keyof typeof zh, string>

/** Japanese dictionary, checked complete against the zh key set. */
export const ja = {
  'glass.title': 'リキッドグラス素材',
  'glass.description': 'サイドバー・本文・入力欄を調整可能なガラスにします。オフにすると元の不透明パネルに戻ります',
  'glass.enable': 'リキッドグラスを有効化',
  'glass.expand': 'パラメータを調整',
  'glass.collapse': 'パラメータを閉じる',
  'glass.lens.blur': 'ぼかし',
  'glass.lens.saturation': '彩度',
  'glass.lens.brightness': '明るさ',
  'glass.lens.alpha': '着色',
  'glass.lens.radius': '角丸',
  'glass.lens.specular': 'エッジのハイライト',
  'glass.lens.shadow': '影',
  'glass.lens.refract': '屈折バンド',
  'glass.hint': '変更は即時反映され、この端末の設定ドキュメントに保存されます',
  'glass.reset': '既定値に戻す',
} satisfies Record<keyof typeof zh, string>

/** Spanish dictionary, checked complete against the zh key set. */
export const es = {
  'glass.title': 'Material de cristal líquido',
  'glass.description': 'Convierte la barra lateral, el panel de lectura y el cuadro de entrada en una lámina de cristal ajustable. Desactivado restaura las superficies opacas',
  'glass.enable': 'Activar cristal líquido',
  'glass.expand': 'Ajustar material',
  'glass.collapse': 'Ocultar ajustes',
  'glass.lens.blur': 'Desenfoque',
  'glass.lens.saturation': 'Saturación',
  'glass.lens.brightness': 'Brillo',
  'glass.lens.alpha': 'Tinte',
  'glass.lens.radius': 'Radio de esquina',
  'glass.lens.specular': 'Realce del borde',
  'glass.lens.shadow': 'Sombra',
  'glass.lens.refract': 'Banda de refracción',
  'glass.hint': 'Los cambios se aplican al instante y se guardan en el documento de ajustes de este equipo',
  'glass.reset': 'Restablecer',
} satisfies Record<keyof typeof zh, string>

/** French dictionary, checked complete against the zh key set. */
export const fr = {
  'glass.title': 'Matière verre liquide',
  'glass.description': 'Transforme la barre latérale, le panneau de lecture et la zone de saisie en une feuille de verre réglable. Désactivé restaure les surfaces opaques',
  'glass.enable': 'Activer le verre liquide',
  'glass.expand': 'Régler la matière',
  'glass.collapse': 'Masquer les réglages',
  'glass.lens.blur': 'Flou',
  'glass.lens.saturation': 'Saturation',
  'glass.lens.brightness': 'Luminosité',
  'glass.lens.alpha': 'Teinte',
  'glass.lens.radius': 'Rayon des angles',
  'glass.lens.specular': 'Reflet du bord',
  'glass.lens.shadow': 'Ombre',
  'glass.lens.refract': 'Bande de réfraction',
  'glass.hint': "Les changements s'appliquent immédiatement et sont enregistrés dans le document de réglages de cet appareil",
  'glass.reset': 'Réinitialiser',
} satisfies Record<keyof typeof zh, string>

/** German dictionary, checked complete against the zh key set. */
export const de = {
  'glass.title': 'Flüssigglas-Material',
  'glass.description': 'Macht Seitenleiste, Lesefläche und Eingabefeld zu einer einstellbaren Glasfläche. Aus stellt die deckenden Flächen wieder her',
  'glass.enable': 'Flüssigglas aktivieren',
  'glass.expand': 'Material einstellen',
  'glass.collapse': 'Einstellungen ausblenden',
  'glass.lens.blur': 'Weichzeichnen',
  'glass.lens.saturation': 'Sättigung',
  'glass.lens.brightness': 'Helligkeit',
  'glass.lens.alpha': 'Tönung',
  'glass.lens.radius': 'Eckenradius',
  'glass.lens.specular': 'Kantenlicht',
  'glass.lens.shadow': 'Schatten',
  'glass.lens.refract': 'Brechungsband',
  'glass.hint': 'Änderungen wirken sofort und werden im Einstellungsdokument dieses Geräts gespeichert',
  'glass.reset': 'Zurücksetzen',
} satisfies Record<keyof typeof zh, string>

/** Russian dictionary, checked complete against the zh key set. */
export const ru = {
  'glass.title': 'Материал «жидкое стекло»',
  'glass.description': 'Превращает боковую панель, область чтения и поле ввода в настраиваемый лист стекла. Выключено — возвращает непрозрачные поверхности',
  'glass.enable': 'Включить жидкое стекло',
  'glass.expand': 'Настроить материал',
  'glass.collapse': 'Скрыть параметры',
  'glass.lens.blur': 'Размытие',
  'glass.lens.saturation': 'Насыщенность',
  'glass.lens.brightness': 'Яркость',
  'glass.lens.alpha': 'Оттенок',
  'glass.lens.radius': 'Радиус углов',
  'glass.lens.specular': 'Блик по краю',
  'glass.lens.shadow': 'Тень',
  'glass.lens.refract': 'Полоса преломления',
  'glass.hint': 'Изменения применяются сразу и сохраняются в документе настроек этого устройства',
  'glass.reset': 'Сбросить',
} satisfies Record<keyof typeof zh, string>

/** Portuguese dictionary, checked complete against the zh key set. */
export const pt = {
  'glass.title': 'Material de vidro líquido',
  'glass.description': 'Transforma a barra lateral, o painel de leitura e a caixa de entrada em uma lâmina de vidro ajustável. Desativado restaura as superfícies opacas',
  'glass.enable': 'Ativar vidro líquido',
  'glass.expand': 'Ajustar material',
  'glass.collapse': 'Ocultar ajustes',
  'glass.lens.blur': 'Desfoque',
  'glass.lens.saturation': 'Saturação',
  'glass.lens.brightness': 'Brilho',
  'glass.lens.alpha': 'Tonalidade',
  'glass.lens.radius': 'Raio do canto',
  'glass.lens.specular': 'Realce da borda',
  'glass.lens.shadow': 'Sombra',
  'glass.lens.refract': 'Faixa de refração',
  'glass.hint': 'As alterações aplicam-se na hora e ficam salvas no documento de ajustes deste dispositivo',
  'glass.reset': 'Redefinir',
} satisfies Record<keyof typeof zh, string>
