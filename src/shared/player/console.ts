/**
 * 由 CoCo 源代码计划解包器解包
 *
 * 模块 ID：55
 */

export { EditorConsole as b }
import * as /* [auto-meaningful-name] */Module_68 from /* 68 */"../../../unrestored/shared/1571/2636/68"
import * as /* [auto-meaningful-name] */Module_28 from /* 28 */"../../../unrestored/shared/1571/2636/28/index"
import * as /* [auto-meaningful-name] */Module_20 from /* 20 */"../../../unrestored/shared/1571/2636/20/index"
import * as /* [auto-meaningful-name] */Module_91 from /* 91 */"../../../unrestored/shared/1571/2636/91"

export interface IConsoleMessage {
  type?: TConsoleMessageType
  msgType?: string
  widgetId?: string
  widgetType?: string
  screenId?: string
  blockId?: string
  message: string
  values?: unknown
}

export type TConsoleMessageType = "print" | "log" | "warning" | "error" | "customError"

export const EXTENSION_WIDGET_MESSAGE_TYPE = "EXTENSION_WIDGET_MESSAGE_TYPE"

export const EditorConsole = new class {

  _pushMessage(data: IConsoleMessage) {
    Module_91.a({
      type: Module_68.b.RUNTIME_LOG,
      data: {
        msgType: "WIDGET_MESSAGE_TYPE",
        ...data
      }
    })
  }

  _pushWidgetMessage(data: IConsoleMessage) {
    const context = Module_20.currentContext()
    Module_91.a({
      type: Module_68.b.RUNTIME_LOG,
      data: {
        ...data,
        msgType: EXTENSION_WIDGET_MESSAGE_TYPE,
        screenId: data.type === "log" ? "" : (context?.screenId) || "",
        blockId: data.type === "log" ? "" : (context?.blockId) || ""
      }
    })
  }

  push(data: IConsoleMessage) {
    Module_91.a({ type: Module_68.b.RUNTIME_LOG, data })
  }

  print(screenId: string, blockId: string, message: string, values?: unknown) {
    this._pushMessage({ type: "print", blockId, screenId, message, values })
  }

  log(messageId: string, values: unknown) {
    this._pushMessage({
      type: "log",
      blockId: "",
      screenId: "",
      message: Module_28.o(messageId),
      values
    })
  }

  customError(screenId: string, blockId: string, message: string, values?: unknown) {
    this._pushMessage({ type: "customError", blockId, screenId, message, values })
  }

  custom(type: TConsoleMessageType, screenId: string, blockId: string, message: string, values?: unknown) {
    this._pushMessage({ type, blockId, screenId, message, values })
  }

  playerWidgetLog(data: IConsoleMessage) {
    this._pushMessage({
      type: "log",
      widgetId: data.widgetId,
      widgetType: data.widgetType,
      blockId: "",
      screenId: "",
      message: Module_28.o(data.message),
      values: data.values
    })
  }

  widgetLog(data: IConsoleMessage) {
    this._pushWidgetMessage({ ...data, type: "log" })
  }

  widgetWarn(data: IConsoleMessage) {
    this._pushWidgetMessage({ ...data, type: "warning" })
  }

  widgetError(data: IConsoleMessage) {
    this._pushWidgetMessage({ ...data, type: "error" })
  }
}
