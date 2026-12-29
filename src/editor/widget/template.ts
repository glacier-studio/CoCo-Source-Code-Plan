/**
 * 由 CoCo 源代码计划解包器解包
 *
 * 模块 ID：33__part-2
 */

"use strict"

import * as /* [auto-meaningful-name] */Module_53 from /* 53 */"../../../unrestored/shared/1571/2636/53"
import { Blink } from "../../shared/packages/@crc/blink/src/index"
import * as /* [auto-meaningful-name] */Module_60 from /* 60 */"../../../unrestored/shared/1571/2636/60"
import { formatWidgetMessage } from "../../shared/widget/custom/language"

var z = ["Size", "Coordinate", "VisibleSwitch", "WidgetOpacity"]
var Y = ["size", "position", "visible", "opacity"]
var K = {
  key: "__opacity",
  label: "",
  valueType: "number",
  defaultValue: 100,
  validators: {
    lessThan: Module_60.j,
    greaterThan: Module_60.r,
    isInteger: true
  }
}
var q = {
  key: "__visible",
  label: "",
  valueType: "boolean",
  defaultValue: true
}
var X = {
  key: "__disabled",
  label: "",
  valueType: "boolean",
  defaultValue: false
}
function Q(e) {
  var /* [auto-meaningful-name] */e$property = e.property
  var /* [auto-meaningful-name] */e$widgetType = e.widgetType
  var /* [auto-meaningful-name] */e$widgetId = e.widgetId
  var /* [auto-meaningful-name] */Widget_get = "widget_get"
  if (e.isSetProperty) {
    Widget_get = "widget_set"
  }
  return "<block type=\"".concat(Widget_get, "\" uncache=\"true\">\n    <mutation property=\"").concat(e$property, "\" widget_type=\"").concat(e$widgetType, "\"></mutation>\n    <field name=\"WIDGET_ID\">").concat(e$widgetId, "</field>\n  </block>")
}
function Z(e) {
  var /* [auto-meaningful-name] */e$property = e.property
  var /* [auto-meaningful-name] */e$widgetType = e.widgetType
  var /* [auto-meaningful-name] */e$widgetId = e.widgetId
  return "<block type=\"widget_method\" uncache=\"true\">\n  <mutation\n    widget_type=\"".concat(e$widgetType, "\"\n    method=\"").concat(e$property, "\">\n  </mutation>\n  <field name=\"WIDGET_ID\">").concat(e$widgetId, "</field>\n</block>")
}

export interface ILine {
  lineLabel: string
  text: string
}

export function addLines(lines: ILine[], key: string) {
  const id = `flyout-line-${key}`
  let groupElement = document.getElementById(id)
  if (!groupElement) {
    groupElement = document.createElement("div")
    groupElement.id = id
    groupElement.style.display = "none"
  }
  lines.forEach(({ lineLabel: id, text }) => {

    let wrapperElement = document.getElementById(id)
    if (wrapperElement) {
      return
    }

    wrapperElement = document.createElement("div")
    wrapperElement.id = id
    wrapperElement.style.display = "flex"
    wrapperElement.style.alignItems = "center"
    wrapperElement.style.width = `${Module_53.b + 40}px`

    const dotElement = document.createElement("div")
    dotElement.style.width = "6px"
    dotElement.style.height = "6px"
    dotElement.style.borderRadius = "50%"
    dotElement.style.backgroundColor = "#82778C"

    const textElement = document.createElement("div")
    textElement.style.fontSize = "14px"
    textElement.style.fontFamily = "NotoSansCJKsc-Medium, NotoSansCJKsc"
    textElement.style.color = "#82778C"
    textElement.style.marginLeft = "8px"
    const message = formatWidgetMessage(key, text) || text
    textElement.innerText = message

    const lineElement = document.createElement("div")
    lineElement.style.flex = "1"
    lineElement.style.height = "1px"
    lineElement.style.backgroundColor = "#F2F2F2"
    lineElement.style.marginLeft = "8px"

    wrapperElement.appendChild(dotElement)
    wrapperElement.appendChild(textElement)
    wrapperElement.appendChild(lineElement)
    groupElement?.appendChild(wrapperElement)

    Blink.mainWorkspace.register_flyout_button(id, () => {
      const foreignObject = document.createElementNS(Module_53.c, "foreignObject")
      foreignObject.style.overflow = "visible"
      const lineElement = document.getElementById(id)
      if (lineElement) {
        const width = lineElement.clientWidth
        const height = lineElement.clientHeight
        foreignObject.setAttribute("width", `${width}`)
        foreignObject.setAttribute("height", `${height}`)
        foreignObject.appendChild(lineElement)
      }
      return {
        svg_group: foreignObject,
        update_callback(element) {
          const lineElement = foreignObject.querySelector(`#${id}`)
          if (!lineElement) {
            return
          }
          let width = lineElement.clientWidth
          let height = lineElement.clientHeight
          width /= Module_53.d
          height /= Module_53.d
          foreignObject.setAttribute("width", `${width}`)
          foreignObject.setAttribute("height", `${height}`)
          element.width = width
          element.height = height
        }
      }
    })
  })
  document.body.append(groupElement)
}

export function lineTemplate({ widgetType, title, lineId }: { widgetType: string, title: string, lineId: string }) {
  const id = `flyout-line-${widgetType}-${lineId}`
  addLines([{ lineLabel: id, text: title }], widgetType)
  return `<label type="${id}"></label>`
}

export { z }
export { Y }
export { K }
export { q }
export { X }
export { Q }
export { Z }
export { addLines as J }
export { lineTemplate as $ }
