// message.ts
import Swal, { type SweetAlertOptions } from "sweetalert2";
const THEME_NAME = "material-ui";

/**
 * Message 类型
 */
export type MessageType = "success" | "error" | "warning" | "info";

/**
 * Toast 配置
 */
export type MessageOptions = SweetAlertOptions & {
  /**
   * 自动关闭时间，单位 ms
   *
   * 0 = 不自动关闭
   *
   * @default 2000
   */
  duration?: number;
};

/**
 * MessageBox 配置
 */
export interface MessageBoxOptions {
  /**
   * 是否显示确认按钮
   *
   * @default true
   */
  confirm?: boolean;

  /**
   * 是否显示取消按钮
   *
   * @default true
   */
  cancel?: boolean;

  /**
   * 确认按钮文字
   *
   * @default "确定"
   */
  confirmText?: string;

  /**
   * 取消按钮文字
   *
   * @default "取消"
   */
  cancelText?: string;
}

/**
 * MessageBox 返回结果
 */
export interface MessageBoxResult {
  /**
   * 用户是否点击了确认按钮
   */
  confirm: boolean;
}

/**
 * Toast
 *
 * 用于短暂通知用户，不需要用户做出决定。
 */
function show(type: MessageType, message: string, options: MessageOptions = {}): Promise<void> {
  const { duration = 2000, ...sweetAlertOptions } = options;

  return Swal.fire({
    toast: true,
    theme: THEME_NAME,
    icon: type,
    title: message,
    position: "center",
    showConfirmButton: false,
    timer: duration > 0 ? duration : undefined,
    timerProgressBar: duration > 0,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
    ...sweetAlertOptions,
  }).then(() => {
    // Toast 对业务层没有返回值
  });
}

/**
 * MessageBox
 *
 * 用于需要用户主动做出决定的场景。
 */
function showBox(
  type: MessageType,
  message: string,
  options: MessageBoxOptions = {},
): Promise<MessageBoxResult> {
  const { confirm = true, cancel = true, confirmText = "确定", cancelText = "取消" } = options;

  return Swal.fire({
    theme: THEME_NAME,
    icon: type,
    title: message,
    showConfirmButton: confirm,
    showCancelButton: cancel,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    // X / ESC / 点击遮罩都视为取消
    showCloseButton: true,
    allowEscapeKey: true,
    allowOutsideClick: true,
  }).then((result): MessageBoxResult => {
    return {
      confirm: result.isConfirmed,
    };
  });
}

/**
 * 全局 Message API
 *
 * Toast：
 *
 * showMessage.success("保存成功")
 * showMessage.error("保存失败")
 * showMessage.warning("网络异常")
 * showMessage.info("正在同步")
 */
export const showMessage = {
  success(message: string, options?: MessageOptions): Promise<void> {
    return show("success", message, options);
  },

  error(message: string, options?: MessageOptions): Promise<void> {
    return show("error", message, options);
  },

  warning(message: string, options?: MessageOptions): Promise<void> {
    return show("warning", message, options);
  },

  info(message: string, options?: MessageOptions): Promise<void> {
    return show("info", message, options);
  },
};

/**
 * 全局 MessageBox API
 *
 * MessageBox：
 *
 * await showMessageBox.warning("确定删除吗？")
 */
export const showMessageBox = {
  success(message: string, options?: MessageBoxOptions): Promise<MessageBoxResult> {
    return showBox("success", message, options);
  },

  error(message: string, options?: MessageBoxOptions): Promise<MessageBoxResult> {
    return showBox("error", message, options);
  },

  warning(message: string, options?: MessageBoxOptions): Promise<MessageBoxResult> {
    return showBox("warning", message, options);
  },

  info(message: string, options?: MessageBoxOptions): Promise<MessageBoxResult> {
    return showBox("info", message, options);
  },
};
