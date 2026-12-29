/**
 * 由 CoCo 源代码计划解包器解包
 *
 * 模块 ID：85
 */

export { getInternalExtensionLanguageId as b }
export { extendWidgetMessages as e }
export { formatWidgetMessage as a }
import * as Language from "../../ui/language"
import { getLanguage } from "../../../editor/redux"
import * as Type from "./type"
import { Types } from "./types"

export function getWidgetNameLanguageId(type: string) {
  return `${type}.__widgetName`
}

export function getInternalExtensionLanguageId(type: string, id: string) {
  return `${type}.${id}`
}

export function extendWidgetMessages(types: Types) {
  const { type } = types
  const messages: Record<string, string> = {}
  const widgetNameId = getWidgetNameLanguageId(type)
  messages[widgetNameId] = types.title
  types.properties.forEach(({ key, label }) => {
    const id = getInternalExtensionLanguageId(type, key)
    messages[id] = label
  })
  const language = getLanguage()
  const localMessages = { [language]: messages }
  Language.extend(localMessages)
}

export function extendCustomWidgetMessage(types: Types, localMessages: Record<Language.Language, Record<string, string>>) {
  for (const language in localMessages) {
    const messages = localMessages[language as Language.Language]
    const scopedMessages: Record<string, string> = {}
    const nameId = getWidgetNameLanguageId(types.type)
    scopedMessages[nameId] = messages[types.title]!
    for (const id in messages) {
      scopedMessages[getInternalExtensionLanguageId(types.type, id)] = messages[id]!
    }
    localMessages[language as Language.Language] = scopedMessages
  }
  Language.extend(localMessages)
}

export function formatWidgetMessage(type: string, id: string, args?: Record<string, string>) {
  if (Type.isExtensions(type)) {
    return id
  }
  const scopedId = `${type}.${id}`
  const language = getLanguage()
  return Language.format(language, scopedId, args)
}
