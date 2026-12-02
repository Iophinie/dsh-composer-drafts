window.__ModuleLoader__.load({
  id: '@local/dsh-composer-drafts',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { createPortal } = require('react-dom')
    const { useCallback, useEffect, useMemo, useRef, useState } = React

    /* --------------------------------------------------------------- text ---- */

    const NS = 'dsh-composer-drafts'
    const DB_NAME = 'dsh-composer-drafts'
    const STORE_NAME = 'drafts'

    const DICT = {
      en: {
        'trigger.drafts': 'Drafts',
        'menu.sendNow': 'Send now',
        'menu.toDrafts': 'Save as draft',
        'panel.title': 'Drafts',
        'panel.subtitle': 'In this chat: {count}',
        'panel.empty': 'No drafts in this chat yet. Right-click the Send button → Save as draft to put the current message here.',
        'panel.hint': 'Right-click a draft to edit it, send it now, or set a send time.',
        'draft.attachmentsOnly': 'Attachments',
        'draft.savedAt': 'Saved at {time}',
        'draft.scheduledAt': 'Send at {time}',
        'draft.actions': 'Draft actions',
        'action.edit': 'Edit',
        'action.sendNow': 'Send now',
        'action.schedule': 'Set send time',
        'action.reschedule': 'Change send time',
        'action.unschedule': 'Cancel send time',
        'action.delete': 'Delete',
        'action.save': 'Save',
        'action.cancel': 'Cancel',
        'action.close': 'Close',
        'action.replaceSend': 'Replace and send',
        'edit.title': 'Edit draft',
        'edit.text': 'Message text',
        'edit.attachments': 'Attachments',
        'edit.addPhoto': 'Add photos',
        'edit.addFiles': 'Add files',
        'edit.imageEdit': 'Edit',
        'edit.remove': 'Remove',
        'edit.noAttachments': 'No attachments in this draft.',
        'edit.placeholder': 'Draft text',
        'image.title': 'Edit image',
        'image.rotateLeft': 'Rotate left',
        'image.rotateRight': 'Rotate right',
        'image.flip': 'Flip',
        'image.cropHint': 'Drag on the image to select a crop area. Apply keeps the rotations and the crop.',
        'image.reset': 'Reset',
        'image.apply': 'Apply',
        'image.busy': 'Processing…',
        'schedule.title': 'Send time',
        'schedule.label': 'Date and time',
        'schedule.hint': 'While DSH is open, the message is sent automatically at this time. If the chat is closed, it is sent the next time the chat opens.',
        'schedule.set': 'Schedule',
        'schedule.clear': 'Remove time',
        'schedule.invalid': 'Choose a future date and time.',
        'confirm.replaceTitle': 'The composer is not empty',
        'confirm.replaceText': 'The text and images currently in the composer will be replaced with this draft.',
        'toast.saved': 'Saved to drafts',
        'toast.updated': 'Draft updated',
        'toast.attachmentsAdded': 'Attachments added',
        'toast.deleted': 'Draft deleted',
        'toast.sent': 'Draft sent',
        'toast.sendFailed': 'Could not send the draft. The message is still in the composer — try again.',
        'toast.busy': 'The composer is busy; try again in a moment',
        'toast.empty': 'There is nothing to save',
        'toast.attachmentMissing': 'Could not read “{name}”. Re-add it and save the draft again.',
        'toast.attachmentsUnreadable': 'Could not read the attachments. Re-add them and save the draft again.',
        'toast.captureFailed': 'Could not read the draft content',
        'toast.restoreFailed': 'Could not restore the attachments into the composer',
        'toast.scheduled': 'Scheduled: {time}',
        'toast.scheduleCleared': 'Send time removed',
        'toast.invalidTime': 'Choose a future date and time',
        'toast.noSend': 'Send is not available right now',
      },
      ru: {
        'trigger.drafts': 'Черновики',
        'menu.sendNow': 'Отправить сейчас',
        'menu.toDrafts': 'В черновики',
        'panel.title': 'Черновики',
        'panel.subtitle': 'В этом чате: {count}',
        'panel.empty': 'В этом чате пока нет черновиков. Нажмите правой кнопкой на кнопку отправки → «В черновики», чтобы сохранить текущее сообщение.',
        'panel.hint': 'Правый клик по черновику открывает действия: редактировать, отправить сейчас, задать время.',
        'draft.attachmentsOnly': 'Вложения',
        'draft.savedAt': 'Сохранено в {time}',
        'draft.scheduledAt': 'Отправка в {time}',
        'draft.actions': 'Действия с черновиком',
        'action.edit': 'Редактировать',
        'action.sendNow': 'Отправить сейчас',
        'action.schedule': 'Задать время отправки',
        'action.reschedule': 'Изменить время отправки',
        'action.unschedule': 'Отменить отправку по времени',
        'action.delete': 'Удалить',
        'action.save': 'Сохранить',
        'action.cancel': 'Отмена',
        'action.close': 'Закрыть',
        'action.replaceSend': 'Заменить и отправить',
        'edit.title': 'Редактирование черновика',
        'edit.text': 'Текст сообщения',
        'edit.attachments': 'Вложения',
        'edit.addPhoto': 'Добавить фото',
        'edit.addFiles': 'Добавить файлы',
        'edit.imageEdit': 'Изменить',
        'edit.remove': 'Удалить',
        'edit.noAttachments': 'В этом черновике нет вложений.',
        'edit.placeholder': 'Текст черновика',
        'image.title': 'Редактирование изображения',
        'image.rotateLeft': 'Повернуть влево',
        'image.rotateRight': 'Повернуть вправо',
        'image.flip': 'Отразить',
        'image.cropHint': 'Выделите область на изображении, чтобы обрезать. «Применить» сохраняет повороты и обрезку.',
        'image.reset': 'Сбросить',
        'image.apply': 'Применить',
        'image.busy': 'Обработка…',
        'schedule.title': 'Время отправки',
        'schedule.label': 'Дата и время',
        'schedule.hint': 'Пока DSH открыт, сообщение отправится автоматически в указанное время. Если чат закрыт — при следующем открытии.',
        'schedule.set': 'Запланировать',
        'schedule.clear': 'Убрать время',
        'schedule.invalid': 'Выберите будущие дату и время.',
        'confirm.replaceTitle': 'Поле ввода не пустое',
        'confirm.replaceText': 'Текст и изображения в поле ввода будут заменены этим черновиком.',
        'toast.saved': 'Сохранено в черновики',
        'toast.updated': 'Черновик обновлён',
        'toast.attachmentsAdded': 'Вложения добавлены',
        'toast.deleted': 'Черновик удалён',
        'toast.sent': 'Черновик отправлен',
        'toast.sendFailed': 'Не удалось отправить черновик. Сообщение осталось в поле ввода — попробуйте ещё раз.',
        'toast.busy': 'Поле ввода занято, попробуйте через момент',
        'toast.empty': 'Нечего сохранять',
        'toast.attachmentMissing': 'Не удалось прочитать файл «{name}». Добавьте его заново и сохраните черновик.',
        'toast.attachmentsUnreadable': 'Не удалось прочитать вложения. Добавьте их заново и сохраните черновик.',
        'toast.captureFailed': 'Не удалось прочитать содержимое черновика',
        'toast.restoreFailed': 'Не удалось вернуть вложения в поле ввода',
        'toast.scheduled': 'Запланировано: {time}',
        'toast.scheduleCleared': 'Время отправки убрано',
        'toast.invalidTime': 'Выберите будущие дату и время',
        'toast.noSend': 'Отправка сейчас недоступна',
      },
      zh: {
        'trigger.drafts': '草稿',
        'menu.sendNow': '立即发送',
        'menu.toDrafts': '存为草稿',
        'panel.title': '草稿',
        'panel.subtitle': '此会话：{count}',
        'panel.empty': '此会话还没有草稿。右键点击发送按钮 →「存为草稿」，保存当前消息。',
        'panel.hint': '右键点击草稿可编辑、立即发送或设置发送时间。',
        'draft.attachmentsOnly': '附件',
        'draft.savedAt': '保存于 {time}',
        'draft.scheduledAt': '将于 {time} 发送',
        'draft.actions': '草稿操作',
        'action.edit': '编辑',
        'action.sendNow': '立即发送',
        'action.schedule': '设置发送时间',
        'action.reschedule': '修改发送时间',
        'action.unschedule': '取消定时发送',
        'action.delete': '删除',
        'action.save': '保存',
        'action.cancel': '取消',
        'action.close': '关闭',
        'action.replaceSend': '替换并发送',
        'edit.title': '编辑草稿',
        'edit.text': '消息文本',
        'edit.attachments': '附件',
        'edit.addPhoto': '添加照片',
        'edit.addFiles': '添加文件',
        'edit.imageEdit': '编辑',
        'edit.remove': '移除',
        'edit.noAttachments': '此草稿没有附件。',
        'edit.placeholder': '草稿文本',
        'image.title': '编辑图片',
        'image.rotateLeft': '向左旋转',
        'image.rotateRight': '向右旋转',
        'image.flip': '翻转',
        'image.cropHint': '在图片上拖动以选择裁剪区域。「应用」会保存旋转和裁剪。',
        'image.reset': '重置',
        'image.apply': '应用',
        'image.busy': '处理中…',
        'schedule.title': '发送时间',
        'schedule.label': '日期和时间',
        'schedule.hint': 'DSH 打开时，消息会在指定时间自动发送；若会话已关闭，则在下次打开时发送。',
        'schedule.set': '定时发送',
        'schedule.clear': '移除时间',
        'schedule.invalid': '请选择未来的日期和时间。',
        'confirm.replaceTitle': '输入框不为空',
        'confirm.replaceText': '输入框中的文本和图片将被此草稿替换。',
        'toast.saved': '已保存为草稿',
        'toast.updated': '草稿已更新',
        'toast.attachmentsAdded': '已添加附件',
        'toast.deleted': '草稿已删除',
        'toast.sent': '草稿已发送',
        'toast.sendFailed': '草稿发送失败。消息仍保留在输入框中，请重试。',
        'toast.busy': '输入框正忙，请稍后再试',
        'toast.empty': '没有可保存的内容',
        'toast.attachmentMissing': '无法读取「{name}」。请重新添加并再次保存草稿。',
        'toast.attachmentsUnreadable': '无法读取附件。请重新添加并再次保存草稿。',
        'toast.captureFailed': '无法读取草稿内容',
        'toast.restoreFailed': '无法把附件恢复到输入框',
        'toast.scheduled': '已定时：{time}',
        'toast.scheduleCleared': '已移除发送时间',
        'toast.invalidTime': '请选择未来的日期和时间',
        'toast.noSend': '当前无法发送',
      },
    }

    let serviceT = null

    function fillPlaceholders(text, params) {
      if (!params) return text
      return String(text).replace(/\{(\w+)\}/g, (match, key) => (
        params[key] === undefined ? match : String(params[key])
      ))
    }

    function localeTag() {
      try {
        const lang = (typeof document !== 'undefined' && document.documentElement.getAttribute('lang'))
          || (typeof navigator !== 'undefined' && navigator.language)
          || 'en'
        return String(lang)
      } catch (_error) {
        return 'en'
      }
    }

    function translate(key, params) {
      let text = null
      if (serviceT) {
        try {
          text = serviceT(key)
        } catch (_error) {
          text = null
        }
      }
      if (!text || text === key) {
        const short = String(localeTag()).slice(0, 2).toLowerCase()
        text = (DICT[short] && DICT[short][key]) || DICT.en[key] || key
      }
      return fillPlaceholders(text, params)
    }

    function useTranslate(props) {
      return useCallback((key, params) => {
        const injected = props && typeof props.t === 'function' ? props.t : null
        if (injected) {
          let text = null
          try {
            text = injected(key)
          } catch (_error) {
            text = null
          }
          if (text && text !== key) return fillPlaceholders(text, params)
        }
        return translate(key, params)
      }, [props && props.t])
    }

    /* -------------------------------------------------------------- utils ---- */

    function pad2(value) {
      return value < 10 ? '0' + String(value) : String(value)
    }

    function formatTime(timestamp) {
      try {
        return new Date(timestamp).toLocaleTimeString(localeTag(), { hour: '2-digit', minute: '2-digit' })
      } catch (_error) {
        const date = new Date(timestamp)
        return pad2(date.getHours()) + ':' + pad2(date.getMinutes())
      }
    }

    function formatDateTime(timestamp) {
      try {
        return new Date(timestamp).toLocaleString(localeTag(), {
          day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit',
        })
      } catch (_error) {
        const date = new Date(timestamp)
        return pad2(date.getDate()) + '.' + pad2(date.getMonth() + 1) + ' ' + formatTime(timestamp)
      }
    }

    function formatBytes(bytes) {
      const value = Math.max(0, Number(bytes) || 0)
      if (value < 1024) return String(value) + ' B'
      const units = ['KB', 'MB', 'GB', 'TB']
      let size = value / 1024
      let unit = 0
      while (size >= 1024 && unit < units.length - 1) {
        size /= 1024
        unit += 1
      }
      return (size >= 10 ? String(Math.round(size)) : String(Math.round(size * 10) / 10)) + ' ' + units[unit]
    }

    function toLocalInput(timestamp) {
      const date = new Date(timestamp)
      return String(date.getFullYear()) + '-'
        + pad2(date.getMonth() + 1) + '-'
        + pad2(date.getDate()) + 'T'
        + pad2(date.getHours()) + ':'
        + pad2(date.getMinutes())
    }

    function defaultScheduleValue() {
      return toLocalInput(Date.now() + 5 * 60 * 1000)
    }

    function parseLocalInput(value) {
      const parsed = new Date(String(value || '')).getTime()
      return Number.isFinite(parsed) ? parsed : null
    }

    function uid() {
      try {
        if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
      } catch (_error) { /* fall through */ }
      return 'dcd-' + String(Date.now()) + '-' + Math.random().toString(16).slice(2)
    }

    function sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms))
    }

    function nextFrame() {
      return new Promise(resolve => {
        let done = false
        const finish = () => {
          if (done) return
          done = true
          resolve()
        }
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(finish)
        setTimeout(finish, 120)
      })
    }

    async function waitFor(check, timeout) {
      const deadline = Date.now() + timeout
      while (Date.now() < deadline) {
        try {
          if (check()) return true
        } catch (_error) { /* a transient read failure just retries */ }
        await sleep(150)
      }
      return false
    }

    function fileNameFor(name, blob) {
      const type = (blob && blob.type) || 'image/png'
      let base = typeof name === 'string' && name.trim() !== '' ? name.trim() : 'image'
      if (!/\.[a-z0-9]{2,6}$/i.test(base)) {
        const ext = type === 'image/jpeg' ? '.jpg'
          : type === 'image/webp' ? '.webp'
            : type === 'image/gif' ? '.gif'
              : '.png'
        base += ext
      }
      return base
    }

    function pngNameFor(name) {
      const base = typeof name === 'string' && name.trim() !== '' ? name.trim() : 'image'
      return base.replace(/\.[a-z0-9]{2,6}$/i, '') + '.png'
    }

    /* -------------------------------------------------------------- store ---- */

    /**
     * Accept drafts written by v0.1 (ordered images) and by this version
     * (ordered images and files). A malformed attachment is dropped instead of
     * breaking the list, and the legacy `images` field becomes `attachments`.
     * @param row - one stored or in-memory draft record.
     * @returns the normalized record, or null when it is not a draft.
     */
    function normalizeRecord(row) {
      if (!row || typeof row !== 'object') return null
      if (typeof row.id !== 'string' || typeof row.sessionId !== 'string') return null
      if (!Array.isArray(row.attachments)) {
        const legacy = Array.isArray(row.images) ? row.images : []
        row.attachments = legacy
          .filter(image => image && image.blob)
          .map(image => ({
            id: typeof image.id === 'string' && image.id !== '' ? image.id : uid(),
            kind: 'image',
            name: typeof image.name === 'string' && image.name !== '' ? image.name : 'image',
            type: typeof image.type === 'string' ? image.type : '',
            blob: image.blob,
          }))
      }
      delete row.images
      row.attachments = row.attachments
        .filter(attachment => attachment && attachment.blob)
        .map(attachment => ({
          id: typeof attachment.id === 'string' && attachment.id !== '' ? attachment.id : uid(),
          kind: attachment.kind === 'file' ? 'file' : 'image',
          name: typeof attachment.name === 'string' && attachment.name !== '' ? attachment.name : 'file',
          type: typeof attachment.type === 'string' ? attachment.type : '',
          blob: attachment.blob,
        }))
      if (typeof row.text !== 'string') row.text = ''
      if (typeof row.createdAt !== 'number') row.createdAt = 0
      return row
    }

    function createDraftStore() {
      const records = new Map()
      const listeners = new Set()
      const listCache = new Map()
      let dbPromise = null
      let loadStarted = false

      function emit() {
        listCache.clear()
        for (const listener of Array.from(listeners)) {
          try {
            listener()
          } catch (error) {
            console.warn('[dsh-composer-drafts] listener failed', error)
          }
        }
      }

      function openDb() {
        if (dbPromise) return dbPromise
        dbPromise = new Promise(resolve => {
          let settled = false
          const done = value => {
            if (settled) return
            settled = true
            resolve(value)
          }
          try {
            if (typeof indexedDB === 'undefined') {
              done(null)
              return
            }
            const request = indexedDB.open(DB_NAME, 1)
            request.onupgradeneeded = () => {
              try {
                const db = request.result
                if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: 'id' })
              } catch (error) {
                console.warn('[dsh-composer-drafts] could not create the store', error)
              }
            }
            request.onsuccess = () => done(request.result)
            request.onerror = () => done(null)
            request.onblocked = () => done(null)
          } catch (_error) {
            done(null)
          }
        })
        return dbPromise
      }

      function persistPut(record) {
        void (async () => {
          const db = await openDb()
          if (!db) return
          try {
            db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).put(record)
          } catch (error) {
            console.warn('[dsh-composer-drafts] could not save a draft', error)
          }
        })()
      }

      function persistDelete(id) {
        void (async () => {
          const db = await openDb()
          if (!db) return
          try {
            db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).delete(id)
          } catch (error) {
            console.warn('[dsh-composer-drafts] could not delete a draft', error)
          }
        })()
      }

      async function load() {
        if (loadStarted) return
        loadStarted = true
        const db = await openDb()
        if (!db) return
        try {
          const request = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).getAll()
          request.onsuccess = () => {
            const rows = Array.isArray(request.result) ? request.result : []
            for (const row of rows) {
              const normalized = normalizeRecord(row)
              if (normalized) records.set(normalized.id, normalized)
            }
            emit()
          }
          request.onerror = () => {}
        } catch (error) {
          console.warn('[dsh-composer-drafts] could not read saved drafts', error)
        }
      }

      function list(sessionId) {
        const cached = listCache.get(sessionId)
        if (cached) return cached
        const items = []
        for (const record of records.values()) {
          if (record.sessionId === sessionId) items.push(record)
        }
        items.sort((left, right) => (right.createdAt || 0) - (left.createdAt || 0))
        listCache.set(sessionId, items)
        return items
      }

      function due(now) {
        const items = []
        for (const record of records.values()) {
          if (typeof record.scheduledAt === 'number' && record.scheduledAt <= now) items.push(record)
        }
        return items
      }

      function get(id) {
        return records.get(id)
      }

      function save(record) {
        const normalized = normalizeRecord(record)
        if (!normalized) return
        normalized.updatedAt = Date.now()
        records.set(normalized.id, normalized)
        emit()
        persistPut(normalized)
      }

      function remove(id) {
        if (!records.delete(id)) return
        emit()
        persistDelete(id)
      }

      function subscribe(listener) {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      }

      return { load, list, due, get, save, remove, subscribe }
    }

    const store = createDraftStore()

    /* ------------------------------------------------------- file capture ---- */

    /**
     * Browser File objects seen entering a composer. The draft rail shows only
     * names for generic files, so the bytes are remembered here when the host
     * intake first receives them; saving a draft then matches the rail by name.
     */
    const capturedFiles = new Map()
    const CAPTURED_FILE_LIMIT = 200

    /** @param file - one browser file entering the composer. */
    function rememberFile(file) {
      try {
        if (!file || typeof file !== 'object' || typeof file.name !== 'string') return
        const key = file.name + '\u0000' + String(file.size) + '\u0000' + String(file.lastModified || 0)
        capturedFiles.set(key, file)
        while (capturedFiles.size > CAPTURED_FILE_LIMIT) {
          const oldest = capturedFiles.keys().next()
          if (oldest.done) break
          capturedFiles.delete(oldest.value)
        }
      } catch (_error) { /* best effort */ }
    }

    /** @param files - a FileList or an array of browser files. */
    function rememberFiles(files) {
      if (!files) return
      try {
        for (const file of files) rememberFile(file)
      } catch (_error) {
        for (let index = 0; index < files.length; index += 1) rememberFile(files[index])
      }
    }

    /**
     * @param name - the file name shown by the rail card.
     * @param size - optional byte size when the caller knows it.
     * @returns the captured browser file, or null when its bytes were not seen.
     */
    function findCapturedFile(name, size) {
      if (typeof name !== 'string' || name === '') return null
      let exact = null
      let any = null
      for (const file of capturedFiles.values()) {
        if (file.name !== name) continue
        if (size === undefined || file.size === size) exact = file
        any = file
      }
      return exact || any
    }

    function useDrafts(sessionId) {
      const [items, setItems] = useState(() => store.list(sessionId))
      useEffect(() => {
        let alive = true
        const update = () => {
          if (alive) setItems(store.list(sessionId))
        }
        update()
        const off = store.subscribe(update)
        return () => {
          alive = false
          off()
        }
      }, [sessionId])
      return items
    }

    function useObjectUrl(blob) {
      const url = useMemo(() => {
        try {
          return blob ? URL.createObjectURL(blob) : ''
        } catch (_error) {
          return ''
        }
      }, [blob])
      useEffect(() => () => {
        if (url) {
          try {
            URL.revokeObjectURL(url)
          } catch (_error) { /* nothing to revoke */ }
        }
      }, [url])
      return url
    }

    const EMPTY_INPUT = {
      draft: '', attachmentIds: [], draftRev: 0, phase: 'plain', occurrences: [], queue: [],
    }

    /** Stable non-hook fallback; the hook is always the same function for one mounted dock. */
    function useAbsentInput() {
      return EMPTY_INPUT
    }

    /* ------------------------------------------------------------ delivery ---- */

    const handles = new Set()
    const delivering = new Set()
    const deliveringSessions = new Set()

    function handleFor(sessionId) {
      let found = null
      for (const handle of handles) {
        if (handle.sessionId !== sessionId) continue
        if (!handle.getCard()) continue
        found = handle
      }
      return found
    }

    function findSendButton(card) {
      return card ? card.querySelector('button[aria-busy]') : null
    }

    function composerInput(handle) {
      try {
        return handle.getInput() || EMPTY_INPUT
      } catch (_error) {
        return EMPTY_INPUT
      }
    }

    function composerBusy(handle) {
      const input = composerInput(handle)
      return input.phase !== 'plain'
    }

    function composerEmpty(handle) {
      const input = composerInput(handle)
      return input.draft.trim() === '' && input.attachmentIds.length === 0
    }

    function makeFile(attachment, index) {
      const blob = attachment.blob
      const type = (blob && blob.type) || attachment.type || ''
      let name = attachment.name || ('attachment-' + String(index + 1))
      if (attachment.kind === 'image') {
        name = fileNameFor(name, blob && blob.type ? blob : { type: type || 'image/png' })
      }
      try {
        return new File([blob], name, { type })
      } catch (_error) {
        return new File([blob], name)
      }
    }

    async function injectAttachments(card, handle, attachments) {
      if (!attachments.length) return true
      const files = attachments.map(makeFile)
      const before = composerInput(handle).attachmentIds.length
      const fileInput = card.querySelector('input[type="file"]')
      let dispatched = false
      if (fileInput && fileInput.disabled !== true) {
        try {
          const transfer = new DataTransfer()
          for (const file of files) transfer.items.add(file)
          fileInput.files = transfer.files
          fileInput.dispatchEvent(new Event('change', { bubbles: true }))
          dispatched = true
        } catch (_error) {
          dispatched = false
        }
      }
      if (!dispatched) {
        try {
          const transfer = new DataTransfer()
          for (const file of files) transfer.items.add(file)
          document.dispatchEvent(new ClipboardEvent('paste', {
            clipboardData: transfer,
            bubbles: true,
            cancelable: true,
          }))
        } catch (_error) {
          return false
        }
      }
      return waitFor(() => composerInput(handle).attachmentIds.length >= before + files.length, 8000)
    }

    async function clickSendWhenReady(card, handle) {
      const deadline = Date.now() + 30000
      while (Date.now() < deadline) {
        const button = findSendButton(card)
        if (!button) return false
        if (button.disabled !== true) {
          button.click()
          // A click that starts no submission (for example the primary seat is
          // still a Stop action) must not consume the draft.
          if (composerInput(handle).phase !== 'plain') return true
          return waitFor(() => composerInput(handle).phase !== 'plain', 1500)
        }
        await sleep(200)
      }
      return false
    }

    /**
     * Watch one delivery settle without holding the draft list hostage.
     * @returns `accepted` when the composer committed and emptied, `rejected`
     * when it returned to plain with content still in it, and `timeout` while
     * the Host is still working.
     */
    async function waitForSettlement(handle) {
      const deadline = Date.now() + 30000
      while (Date.now() < deadline) {
        const input = composerInput(handle)
        if (input.phase === 'plain') {
          return input.draft === '' && input.attachmentIds.length === 0 ? 'accepted' : 'rejected'
        }
        await sleep(200)
      }
      return 'timeout'
    }

    function forceClearComposer(handle) {
      const input = composerInput(handle)
      for (const id of Array.from(input.attachmentIds || [])) {
        try {
          handle.removeAttachment(id)
        } catch (_error) { /* a busy machine refuses; the delivery then fails cleanly */ }
      }
      try {
        handle.setDraft('')
      } catch (_error) { /* covered by the emptiness re-check */ }
    }

    async function deliverDraft(record, options) {
      const force = options && options.force === true
      const quiet = options && options.quiet === true
      if (!record || delivering.has(record.id)) return { ok: false, reason: 'busy' }
      if (deliveringSessions.has(record.sessionId)) return { ok: false, reason: 'busy' }
      const handle = handleFor(record.sessionId)
      if (!handle) return { ok: false, reason: 'no-composer' }
      if (composerBusy(handle)) {
        if (!quiet) handle.notify(translate('toast.busy'))
        return { ok: false, reason: 'busy' }
      }
      const card = handle.getCard()
      if (!card) return { ok: false, reason: 'no-composer' }
      if (!force && !composerEmpty(handle)) {
        if (!quiet) handle.notify(translate('toast.busy'))
        return { ok: false, reason: 'busy' }
      }
      delivering.add(record.id)
      deliveringSessions.add(record.sessionId)
      try {
        handle.closePanel()
        await nextFrame()
        await nextFrame()
        if (composerBusy(handle)) {
          if (!quiet) handle.notify(translate('toast.busy'))
          return { ok: false, reason: 'busy' }
        }
        if (force) forceClearComposer(handle)
        try {
          handle.setDraft(record.text || '')
        } catch (_error) {
          handle.notify(translate('toast.restoreFailed'))
          return { ok: false, reason: 'restore' }
        }
        if (record.attachments && record.attachments.length) {
          const restored = await injectAttachments(card, handle, record.attachments)
          if (!restored) {
            handle.notify(translate('toast.restoreFailed'))
            return { ok: false, reason: 'restore' }
          }
        }
        const clicked = await clickSendWhenReady(card, handle)
        if (!clicked) {
          if (!quiet) handle.notify(translate('toast.noSend'))
          return { ok: false, reason: 'send' }
        }
        // The send is under way: the draft leaves the list now, not after the
        // Host round-trip. A refusal keeps the text in the composer for a retry.
        store.remove(record.id)
        const settlement = await waitForSettlement(handle)
        if (settlement === 'rejected') {
          handle.notify(translate('toast.sendFailed'))
          return { ok: false, reason: 'rejected' }
        }
        if (settlement === 'accepted') handle.notify(translate('toast.sent'))
        return { ok: true }
      } finally {
        delivering.delete(record.id)
        deliveringSessions.delete(record.sessionId)
      }
    }

    async function flushDue() {
      const now = Date.now()
      for (const record of store.due(now)) {
        if (delivering.has(record.id)) continue
        const handle = handleFor(record.sessionId)
        if (!handle) continue
        if (composerBusy(handle) || !composerEmpty(handle)) continue
        void deliverDraft(record, { quiet: true })
      }
    }

    /* ------------------------------------------------------------ capture ---- */

    async function blobFromImage(img) {
      const src = img.currentSrc || img.src || ''
      if (!src) return null
      try {
        const response = await fetch(src)
        if (response.ok) {
          const blob = await response.blob()
          if (blob && blob.size > 0) return blob
        }
      } catch (_error) {
        // A revoked or restricted object URL falls back to the rendered pixels.
      }
      try {
        const width = img.naturalWidth || 0
        const height = img.naturalHeight || 0
        if (width === 0 || height === 0) return null
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        canvas.getContext('2d').drawImage(img, 0, 0)
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
        return blob || null
      } catch (_error) {
        return null
      }
    }

    function isImagePreviewNode(img) {
      if (typeof img.closest !== 'function') return false
      if (img.closest('[data-composer-overlay]') !== null) return false
      const src = img.getAttribute('src') || ''
      return src.startsWith('blob:') || src.startsWith('data:image/')
    }

    /**
     * The shipped pending-file card is the only div title=name inside the
     * composer; the image thumbnails are buttons, so this does not match them.
     */
    function isFileCardNode(node) {
      if (!node || node.tagName !== 'DIV') return false
      const title = node.getAttribute('title')
      if (typeof title !== 'string' || title === '') return false
      if (typeof node.closest === 'function' && node.closest('[data-composer-overlay]') !== null) return false
      const buttons = node.querySelectorAll(':scope > button')
      if (buttons.length < 1) return false
      return (node.textContent || '').indexOf(title) !== -1
    }

    /** @param card - the composer card. @returns rail nodes in draft order. */
    function orderedAttachmentNodes(card) {
      const nodes = []
      for (const img of card.querySelectorAll('img')) {
        if (isImagePreviewNode(img)) nodes.push({ kind: 'image', node: img })
      }
      for (const div of card.querySelectorAll('div[title]')) {
        if (isFileCardNode(div)) nodes.push({ kind: 'file', node: div })
      }
      nodes.sort((left, right) => {
        if (left.node === right.node) return 0
        return (left.node.compareDocumentPosition(right.node) & 4) ? -1 : 1
      })
      return nodes
    }

    /**
     * Read the composer's current attachments in draft order. Images are read
     * from their preview URL; generic files are matched to the browser File
     * objects remembered at intake by their displayed name.
     * @param card - the composer card.
     * @param expectedCount - current InputState attachment count, when known.
     * @returns ordered attachments ready to persist.
     */
    async function captureDraftAttachments(card, expectedCount) {
      const nodes = orderedAttachmentNodes(card)
      if (typeof expectedCount === 'number' && nodes.length !== expectedCount) {
        throw new Error('attachment count mismatch: ' + String(nodes.length) + ' != ' + String(expectedCount))
      }
      const attachments = []
      for (const entry of nodes) {
        if (entry.kind === 'image') {
          const img = entry.node
          const blob = await blobFromImage(img)
          if (!blob) throw new Error('image read failed')
          attachments.push({
            id: uid(),
            kind: 'image',
            name: fileNameFor(img.alt, blob),
            type: blob.type || 'image/png',
            blob,
          })
          continue
        }
        const node = entry.node
        const name = node.getAttribute('title') || ''
        const file = findCapturedFile(name)
        if (!file) {
          const error = new Error('file bytes unavailable')
          error.attachmentName = name
          throw error
        }
        attachments.push({
          id: uid(),
          kind: 'file',
          name: file.name || name,
          type: file.type || '',
          blob: file,
        })
      }
      return attachments
    }

    /* -------------------------------------------------------------- icons ---- */

    function Svg(props, children) {
      return h('svg', {
        viewBox: '0 0 16 16',
        width: props.size || 15,
        height: props.size || 15,
        'aria-hidden': 'true',
        focusable: 'false',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.6,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }, children)
    }

    function IconSend(props) {
      return Svg(props, [
        h('path', { key: 'p1', d: 'M14.2 1.9 1.6 6.7l5.1 2.1 2.1 5.1 5.4-12Z' }),
        h('path', { key: 'p2', d: 'M6.7 8.8 9.6 5.9' }),
      ])
    }

    function IconDraft(props) {
      return Svg(props, [
        h('path', { key: 'p1', d: 'M9.5 1.8H4.2A1.4 1.4 0 0 0 2.8 3.2v9.6A1.4 1.4 0 0 0 4.2 14.2h7.6a1.4 1.4 0 0 0 1.4-1.4V5.7Z' }),
        h('path', { key: 'p2', d: 'M9.4 1.9v3.9h3.9' }),
        h('path', { key: 'p3', d: 'M5.3 9.2h4.6M5.3 11.4h3' }),
      ])
    }

    function IconEdit(props) {
      return Svg(props, [
        h('path', { key: 'p1', d: 'M11.1 2.3a1.7 1.7 0 0 1 2.4 2.4L6 12.2l-3.3.9.9-3.3Z' }),
        h('path', { key: 'p2', d: 'M9.8 3.6 12.4 6.2' }),
      ])
    }

    function IconClock(props) {
      return Svg(props, [
        h('circle', { key: 'c', cx: 8, cy: 8, r: 6.2 }),
        h('path', { key: 'p', d: 'M8 4.4V8l2.6 1.6' }),
      ])
    }

    function IconCalendar(props) {
      return Svg(props, [
        h('rect', { key: 'r', x: 2.2, y: 3.2, width: 11.6, height: 10.4, rx: 1.6 }),
        h('path', { key: 'p1', d: 'M2.4 6.6h11.2M5.4 1.8v2.6M10.6 1.8v2.6' }),
      ])
    }

    function IconTrash(props) {
      return Svg(props, [
        h('path', { key: 'p1', d: 'M2.8 4.4h10.4M6.2 4.4V2.9h3.6v1.5M4.2 4.4l.6 8.3a1 1 0 0 0 1 .9h4.4a1 1 0 0 0 1-.9l.6-8.3' }),
        h('path', { key: 'p2', d: 'M6.6 7v3.8M9.4 7v3.8' }),
      ])
    }

    function IconClose(props) {
      return Svg(props, h('path', { d: 'M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5' }))
    }

    function IconMore(props) {
      return Svg(props, [
        h('circle', { key: 'a', cx: 3.3, cy: 8, r: 1.1, fill: 'currentColor', stroke: 'none' }),
        h('circle', { key: 'b', cx: 8, cy: 8, r: 1.1, fill: 'currentColor', stroke: 'none' }),
        h('circle', { key: 'c', cx: 12.7, cy: 8, r: 1.1, fill: 'currentColor', stroke: 'none' }),
      ])
    }

    function IconRotateLeft(props) {
      return Svg(props, [
        h('path', { key: 'p1', d: 'M2.6 6.4A6 6 0 1 1 3.5 11' }),
        h('path', { key: 'p2', d: 'M2.4 2.6v4h4' }),
      ])
    }

    function IconRotateRight(props) {
      return Svg(props, [
        h('path', { key: 'p1', d: 'M13.4 6.4A6 6 0 1 0 12.5 11' }),
        h('path', { key: 'p2', d: 'M13.6 2.6v4h-4' }),
      ])
    }

    function IconFlip(props) {
      return Svg(props, [
        h('path', { key: 'p1', d: 'M8 2.2v11.6' }),
        h('path', { key: 'p2', d: 'M6 3.2 2.4 8 6 12.8Z' }),
        h('path', { key: 'p3', d: 'M10 3.2 13.6 8 10 12.8Z' }),
      ])
    }

    function IconFile(props) {
      return Svg(props, [
        h('path', { key: 'p1', d: 'M9.5 1.8H4.2A1.4 1.4 0 0 0 2.8 3.2v9.6A1.4 1.4 0 0 0 4.2 14.2h7.6a1.4 1.4 0 0 0 1.4-1.4V5.7Z' }),
        h('path', { key: 'p2', d: 'M9.4 1.9v3.9h3.9' }),
      ])
    }

    /* ---------------------------------------------------------------- css ---- */

    const CSS = `
.dcd-anchor { display: none; }
.dcd-trigger { display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 7px; border: 0; border-radius: 7px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 11.5px; line-height: 1; cursor: pointer; }
.dcd-trigger:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.dcd-trigger:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dcd-count { min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; background: var(--dsw-alias-brand-primary); color: #fff; font-size: 10px; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; }
.dcd-backdrop { position: fixed; inset: 0; z-index: 2147483000; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(0, 0, 0, 0.38); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); }
.dcd-panel { width: min(560px, 100%); max-height: min(82vh, 760px); display: flex; flex-direction: column; overflow: hidden; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 16px; box-shadow: 0 24px 80px rgba(0, 0, 0, 0.35); outline: none; }
.dcd-panel.dcd-narrow { width: min(520px, 100%); }
.dcd-head { display: flex; align-items: flex-start; gap: 12px; padding: 16px 18px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
.dcd-head-main { flex: 1; min-width: 0; }
.dcd-title { margin: 0; font-size: 16px; font-weight: 600; line-height: 1.35; }
.dcd-sub { margin-top: 2px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.dcd-iconbtn { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.dcd-iconbtn:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.dcd-iconbtn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dcd-list { overflow: auto; padding: 10px 12px 4px; display: flex; flex-direction: column; gap: 8px; }
.dcd-item { padding: 10px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-2); cursor: context-menu; outline: none; }
.dcd-item:hover, .dcd-item:focus-visible { border-color: var(--dsw-alias-border-l2); }
.dcd-text { font-size: 13px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.dcd-text.dcd-muted { color: var(--dsw-alias-label-secondary); font-style: italic; }
.dcd-thumbs { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.dcd-attachments { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; }
.dcd-file-chip { display: inline-flex; align-items: center; gap: 6px; max-width: 260px; padding: 5px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font-size: 11.5px; line-height: 1.3; }
.dcd-file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dcd-file-size { flex: none; color: var(--dsw-alias-label-secondary); }
.dcd-thumb { width: 56px; height: 56px; flex: none; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); object-fit: cover; }
.dcd-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; margin-top: 8px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.dcd-scheduled { color: var(--dsw-alias-brand-primary); font-weight: 500; }
.dcd-more { margin-left: auto; }
.dcd-empty { padding: 34px 20px; text-align: center; font-size: 13px; line-height: 1.65; color: var(--dsw-alias-label-secondary); }
.dcd-hint { padding: 6px 18px 14px; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.dcd-menu { position: fixed; z-index: 2147483002; min-width: 232px; padding: 6px; display: flex; flex-direction: column; gap: 2px; background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; box-shadow: 0 12px 40px rgba(0, 0, 0, 0.32); }
.dcd-menu > button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; border: 0; border-radius: 8px; background: transparent; color: inherit; font: inherit; font-size: 13px; line-height: 1.35; text-align: left; cursor: pointer; }
.dcd-menu > button:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2); }
.dcd-menu > button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.dcd-menu > button:disabled { opacity: 0.45; cursor: default; }
.dcd-menu > button.dcd-danger { color: var(--dsw-alias-state-error-primary); }
.dcd-sep { height: 1px; margin: 4px 6px; background: var(--dsw-alias-border-l1); }
.dcd-field { display: flex; flex-direction: column; gap: 6px; padding: 14px 18px 0; }
.dcd-field > label { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.dcd-textarea, .dcd-input { width: 100%; box-sizing: border-box; padding: 9px 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 1.45; outline: none; }
.dcd-textarea { min-height: 96px; resize: vertical; }
.dcd-textarea:focus, .dcd-input:focus { border-color: var(--dsw-alias-brand-primary); }
.dcd-editor-images { display: flex; flex-direction: column; gap: 8px; max-height: 34vh; overflow: auto; padding: 8px 18px 0; }
.dcd-editor-image { display: flex; align-items: center; gap: 10px; padding: 6px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; }
.dcd-editor-image img { width: 52px; height: 52px; flex: none; border-radius: 6px; object-fit: cover; background: var(--dsw-alias-bg-base); }
.dcd-editor-image .dcd-image-name { flex: 1; min-width: 0; font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dcd-field-row { flex-direction: row; align-items: center; justify-content: space-between; gap: 10px; }
.dcd-attach-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.dcd-editor-file { display: flex; align-items: center; gap: 10px; padding: 6px 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; }
.dcd-editor-file .dcd-file-name { flex: 1; min-width: 0; font-size: 12px; }
.dcd-editor-file .dcd-file-size { flex: none; font-size: 11px; }
.dcd-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 8px; padding: 14px 18px; border-top: 1px solid var(--dsw-alias-border-l1); margin-top: 12px; }
.dcd-btn { padding: 7px 14px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 1.3; cursor: pointer; }
.dcd-btn:hover { background: var(--dsw-alias-bg-layer-2); }
.dcd-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.dcd-btn.dcd-primary { border-color: transparent; background: var(--dsw-alias-brand-primary); color: #fff; }
.dcd-btn.dcd-primary:hover { filter: brightness(1.06); }
.dcd-btn.dcd-danger { color: var(--dsw-alias-state-error-primary); }
.dcd-canvas-wrap { display: flex; align-items: center; justify-content: center; padding: 12px 18px; background: var(--dsw-alias-bg-base); border-top: 1px solid var(--dsw-alias-border-l1); border-bottom: 1px solid var(--dsw-alias-border-l1); overflow: auto; }
.dcd-canvas { display: block; max-width: 100%; border-radius: 8px; touch-action: none; cursor: crosshair; }
.dcd-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 10px 18px 0; }
.dcd-crop-hint { padding: 8px 18px 0; font-size: 11px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
.dcd-error { margin: 10px 18px 0; padding: 7px 10px; border-radius: 8px; font-size: 12px; color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }
.dcd-toast { position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%); z-index: 2147483003; max-width: min(440px, 90vw); padding: 9px 14px; border-radius: 10px; background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); border: 1px solid var(--dsw-alias-border-l1); box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3); font-size: 12.5px; line-height: 1.45; }
`

    /* ---------------------------------------------------------- primitives ---- */

    function Modal({ t, title, subtitle, onClose, children, footer, wide, className }) {
      const boxRef = useRef(null)
      useEffect(() => {
        const previous = document.activeElement
        const box = boxRef.current
        if (box) {
          try { box.focus({ preventScroll: true }) } catch (_error) { /* ignore */ }
        }
        return () => {
          if (previous && typeof previous.focus === 'function') {
            try { previous.focus({ preventScroll: true }) } catch (_error) { /* the opener may be gone */ }
          }
        }
      }, [])
      return createPortal(h('div', {
        className: 'dcd-backdrop',
        onMouseDown: event => {
          if (event.target === event.currentTarget) onClose()
        },
      }, h('div', {
        ref: boxRef,
        className: 'dcd-panel' + (wide ? '' : ' dcd-narrow') + (className ? ' ' + className : ''),
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': title,
        tabIndex: -1,
      },
      h('div', { className: 'dcd-head' },
        h('div', { className: 'dcd-head-main' },
          h('h2', { className: 'dcd-title' }, title),
          subtitle ? h('div', { className: 'dcd-sub' }, subtitle) : null),
        h('button', {
          type: 'button',
          className: 'dcd-iconbtn',
          'aria-label': t('action.close'),
          title: t('action.close'),
          onClick: onClose,
        }, h(IconClose, { size: 14 }))),
      children,
      footer ? h('div', { className: 'dcd-actions' }, footer) : null)), document.body)
    }

    function EmptyHint({ children }) {
      return h('div', { className: 'dcd-empty' }, children)
    }

    function Thumb({ blob, className }) {
      const url = useObjectUrl(blob)
      if (!url) return null
      return h('img', { className: className || 'dcd-thumb', src: url, alt: '', draggable: false })
    }

    function FloatingMenu({ t, x, y, items, onClose }) {
      const ref = useRef(null)
      const [position, setPosition] = useState({ left: x, top: y })
      useEffect(() => {
        const element = ref.current
        if (!element) return
        const rect = element.getBoundingClientRect()
        const margin = 8
        let left = x
        let top = y
        if (left + rect.width > window.innerWidth - margin) left = Math.max(margin, window.innerWidth - rect.width - margin)
        if (top + rect.height > window.innerHeight - margin) top = Math.max(margin, window.innerHeight - rect.height - margin)
        setPosition({ left, top })
      }, [x, y])
      useEffect(() => {
        const onPointerDown = event => {
          if (ref.current && event.target instanceof Node && ref.current.contains(event.target)) return
          onClose()
        }
        window.addEventListener('pointerdown', onPointerDown, true)
        return () => window.removeEventListener('pointerdown', onPointerDown, true)
      }, [onClose])
      return createPortal(h('div', {
        ref,
        className: 'dcd-menu',
        role: 'menu',
        'aria-label': t('draft.actions'),
        style: { left: position.left + 'px', top: position.top + 'px' },
      }, items.map(item => (item.separator
        ? h('div', { key: item.key, className: 'dcd-sep', role: 'separator' })
        : h('button', {
          key: item.key,
          type: 'button',
          role: 'menuitem',
          disabled: item.disabled === true,
          className: item.danger ? 'dcd-danger' : undefined,
          onClick: () => {
            if (item.disabled === true) return
            onClose()
            item.onSelect()
          },
        }, item.icon ? h(item.icon, { size: 15 }) : null, h('span', null, item.label))))), document.body)
    }

    /* ------------------------------------------------------------ the dock ---- */

    function DraftsDock(props) {
      const sessionId = props.sessionId
      const useInput = props.useInput
      const inputActions = props.inputActions || {
        setDraft: () => {},
        removeAttachment: () => {},
      }
      const t = useTranslate(props)
      const inputHook = typeof useInput === 'function' ? useInput : useAbsentInput
      const input = inputHook(snapshot => snapshot) || EMPTY_INPUT
      const drafts = useDrafts(sessionId)
      const anchorRef = useRef(null)
      const inputRef = useRef(input)
      inputRef.current = input

      const [menu, setMenu] = useState(null)
      const [panelOpen, setPanelOpen] = useState(false)
      const [editing, setEditing] = useState(null)
      const [imageEdit, setImageEdit] = useState(null)
      const [schedule, setSchedule] = useState(null)
      const [confirm, setConfirm] = useState(null)
      const [toast, setToast] = useState(null)
      const toastRef = useRef(0)
      const toastTimer = useRef(0)

      const showToast = useCallback(text => {
        toastRef.current += 1
        setToast({ id: toastRef.current, text })
        clearTimeout(toastTimer.current)
        toastTimer.current = setTimeout(() => { setToast(null) }, 3400)
      }, [])
      useEffect(() => () => { clearTimeout(toastTimer.current) }, [])

      const notifyRef = useRef(showToast)
      notifyRef.current = showToast

      const findCard = useCallback(() => {
        const element = anchorRef.current
        if (!element) return null
        if (typeof element.closest === 'function') {
          const own = element.closest('[data-composer-card]')
          if (own) return own
        }
        let node = element.parentElement
        while (node && node !== document.body) {
          if (node.querySelector) {
            const card = node.querySelector(':scope > [data-composer-card]')
            if (card) return card
          }
          node = node.parentElement
        }
        return null
      }, [])

      const handle = useMemo(() => ({
        sessionId,
        getCard: findCard,
        getInput: () => inputRef.current,
        notify: text => { notifyRef.current(text) },
        closePanel: () => { setPanelOpen(false) },
        setDraft: text => { inputActions.setDraft(text) },
        removeAttachment: id => { inputActions.removeAttachment(id) },
      }), [sessionId, findCard, inputActions])

      useEffect(() => {
        handles.add(handle)
        return () => { handles.delete(handle) }
      }, [handle])

      // Leaving the chat resets every transient surface of this composer.
      useEffect(() => {
        setMenu(null)
        setPanelOpen(false)
        setEditing(null)
        setImageEdit(null)
        setSchedule(null)
        setConfirm(null)
      }, [sessionId])

      // A draft scheduled while another chat was open is delivered when its chat returns.
      useEffect(() => {
        const timer = setTimeout(() => { void flushDue() }, 700)
        return () => { clearTimeout(timer) }
      }, [sessionId])

      // Right-click on the composer's primary (Send) button opens the mini menu.
      useEffect(() => {
        const onContextMenu = event => {
          const card = findCard()
          if (!card || !(event.target instanceof Element)) return
          const button = event.target.closest('button[aria-busy]')
          if (!button || !card.contains(button)) return
          event.preventDefault()
          event.stopPropagation()
          setMenu({ kind: 'send', x: event.clientX, y: event.clientY })
        }
        window.addEventListener('contextmenu', onContextMenu, true)
        return () => { window.removeEventListener('contextmenu', onContextMenu, true) }
      }, [findCard])

      // Escape closes the topmost surface; the capture listener keeps the host's
      // Esc-Esc stop gesture from firing while our interface is in front.
      useEffect(() => {
        if (!menu && !panelOpen && !editing && !imageEdit && !schedule && !confirm) return undefined
        const onKey = event => {
          if (event.key !== 'Escape' || event.defaultPrevented) return
          event.preventDefault()
          event.stopPropagation()
          if (imageEdit) setImageEdit(null)
          else if (editing) setEditing(null)
          else if (schedule) setSchedule(null)
          else if (confirm) setConfirm(null)
          else if (menu) setMenu(null)
          else if (panelOpen) setPanelOpen(false)
        }
        window.addEventListener('keydown', onKey, true)
        return () => { window.removeEventListener('keydown', onKey, true) }
      }, [menu, panelOpen, editing, imageEdit, schedule, confirm])

      const openMenuForDraft = useCallback((draft, x, y) => {
        setMenu({ kind: 'draft', draftId: draft.id, x, y })
      }, [])

      const captureAttachments = async expectedCount => {
        const card = findCard()
        if (!card) return null
        const attachments = await captureDraftAttachments(card, expectedCount)
        return { card, attachments }
      }

      const saveCurrentAsDraft = async () => {
        const card = findCard()
        const current = inputRef.current
        if (!card || !current) return
        if (current.phase !== 'plain') {
          showToast(t('toast.busy'))
          return
        }
        if (current.draft.trim() === '' && current.attachmentIds.length === 0) {
          showToast(t('toast.empty'))
          return
        }
        const snapshotText = current.draft
        const snapshotIds = Array.from(current.attachmentIds)
        let captured
        try {
          captured = await captureAttachments(snapshotIds.length)
        } catch (error) {
          showToast(error && error.attachmentName
            ? t('toast.attachmentMissing', { name: error.attachmentName })
            : t('toast.attachmentsUnreadable'))
          return
        }
        if (!captured) return
        const latest = inputRef.current
        if (!latest || latest.phase !== 'plain'
          || latest.draft !== snapshotText || latest.attachmentIds.length !== snapshotIds.length) {
          showToast(t('toast.busy'))
          return
        }
        if (captured.attachments.length !== snapshotIds.length) {
          showToast(t('toast.attachmentsUnreadable'))
          return
        }
        const now = Date.now()
        const record = {
          id: uid(),
          sessionId,
          text: snapshotText,
          attachments: captured.attachments,
          createdAt: now,
          updatedAt: now,
          scheduledAt: null,
        }
        store.save(record)
        for (const id of snapshotIds) {
          try { inputActions.removeAttachment(id) } catch (_error) { /* removal is best effort */ }
        }
        try { inputActions.setDraft('') } catch (_error) { /* same */ }
        showToast(t('toast.saved'))
        setPanelOpen(true)
      }

      const sendFromButton = () => {
        const card = findCard()
        const button = findSendButton(card)
        if (!button || button.disabled === true) {
          showToast(t('toast.noSend'))
          return
        }
        button.click()
      }

      const requestSend = record => {
        const current = inputRef.current
        if (!current) return
        if (current.phase !== 'plain') {
          showToast(t('toast.busy'))
          return
        }
        if (current.draft.trim() !== '' || current.attachmentIds.length > 0) {
          setConfirm({
            record,
            title: t('confirm.replaceTitle'),
            text: t('confirm.replaceText'),
            actionLabel: t('action.replaceSend'),
          })
          return
        }
        setPanelOpen(false)
        void deliverDraft(record, {})
      }

      const scheduleDraft = (record, value) => {
        const timestamp = parseLocalInput(value)
        if (timestamp === null || timestamp <= Date.now()) {
          showToast(t('toast.invalidTime'))
          return
        }
        store.save(Object.assign({}, record, { scheduledAt: timestamp }))
        setSchedule(null)
        showToast(t('toast.scheduled', { time: formatDateTime(timestamp) }))
      }

      const clearSchedule = record => {
        store.save(Object.assign({}, record, { scheduledAt: null }))
        setSchedule(null)
        showToast(t('toast.scheduleCleared'))
      }

      const saveEdit = () => {
        if (!editing) return
        const record = store.get(editing.record.id)
        if (record) {
          store.save(Object.assign({}, record, { text: editing.text, attachments: editing.attachments }))
          showToast(t('toast.updated'))
        }
        setEditing(null)
        setImageEdit(null)
      }

      const deleteDraft = record => {
        store.remove(record.id)
        showToast(t('toast.deleted'))
      }

      const menuItems = useMemo(() => {
        if (!menu) return null
        if (menu.kind === 'send') {
          const current = inputRef.current
          const hasContent = current.phase === 'plain'
            && (current.draft.trim() !== '' || current.attachmentIds.length > 0)
          return [
            {
              key: 'send',
              label: t('menu.sendNow'),
              icon: IconSend,
              disabled: !hasContent,
              onSelect: sendFromButton,
            },
            {
              key: 'draft',
              label: t('menu.toDrafts'),
              icon: IconDraft,
              disabled: !hasContent,
              onSelect: () => { void saveCurrentAsDraft() },
            },
          ]
        }
        const record = store.get(menu.draftId)
        if (!record) return null
        const items = [
          {
            key: 'edit',
            label: t('action.edit'),
            icon: IconEdit,
            onSelect: () => {
              setEditing({
                record,
                text: record.text,
                attachments: record.attachments.map(attachment => Object.assign({}, attachment)),
              })
            },
          },
          {
            key: 'send',
            label: t('action.sendNow'),
            icon: IconSend,
            onSelect: () => { requestSend(record) },
          },
          {
            key: 'schedule',
            label: record.scheduledAt ? t('action.reschedule') : t('action.schedule'),
            icon: IconCalendar,
            onSelect: () => {
              setSchedule({
                record,
                value: record.scheduledAt ? toLocalInput(record.scheduledAt) : defaultScheduleValue(),
              })
            },
          },
        ]
        if (record.scheduledAt) {
          items.push({
            key: 'unschedule',
            label: t('action.unschedule'),
            icon: IconClock,
            onSelect: () => { clearSchedule(record) },
          })
        }
        items.push({ key: 'sep', separator: true })
        items.push({
          key: 'delete',
          label: t('action.delete'),
          icon: IconTrash,
          danger: true,
          onSelect: () => { deleteDraft(record) },
        })
        return items
      }, [menu, drafts, t])

      return h(React.Fragment, null,
        h('style', { key: 'style' }, CSS),
        h('span', { key: 'anchor', ref: anchorRef, className: 'dcd-anchor', 'aria-hidden': 'true' }),
        drafts.length > 0 ? h('button', {
          key: 'trigger',
          type: 'button',
          className: 'dcd-trigger',
          onClick: () => { setPanelOpen(true) },
          'aria-haspopup': 'dialog',
          'aria-label': t('trigger.drafts'),
          title: t('trigger.drafts'),
        },
        h(IconClock, { size: 13 }),
        h('span', { className: 'dcd-count' }, String(drafts.length))) : null,

        menu && menuItems ? h(FloatingMenu, {
          key: 'menu',
          t,
          x: menu.x,
          y: menu.y,
          items: menuItems,
          onClose: () => { setMenu(null) },
        }) : null,

        panelOpen ? h(DraftsPanel, {
          key: 'panel',
          t,
          drafts,
          onClose: () => { setPanelOpen(false) },
          onOpenMenu: openMenuForDraft,
        }) : null,

        editing ? h(EditDraftDialog, {
          key: editing.record.id,
          t,
          draft: editing,
          onChangeText: text => {
            setEditing(current => (current ? Object.assign({}, current, { text }) : current))
          },
          onRemoveAttachment: id => {
            setEditing(current => (current
              ? Object.assign({}, current, {
                attachments: current.attachments.filter(attachment => attachment.id !== id),
              })
              : current))
          },
          onAddAttachments: files => {
            if (!files || files.length === 0) return
            const added = []
            for (const file of files) {
              if (!file || typeof file.name !== 'string') continue
              const image = typeof file.type === 'string' && file.type.startsWith('image/')
              added.push({
                id: uid(),
                kind: image ? 'image' : 'file',
                name: file.name,
                type: file.type || '',
                blob: file,
              })
            }
            if (added.length === 0) return
            setEditing(current => (current
              ? Object.assign({}, current, { attachments: current.attachments.concat(added) })
              : current))
            showToast(t('toast.attachmentsAdded'))
          },
          onEditImage: attachmentId => {
            const index = editing.attachments.findIndex(attachment => attachment.id === attachmentId)
            if (index >= 0) setImageEdit({ index })
          },
          onSave: saveEdit,
          onCancel: () => { setEditing(null); setImageEdit(null) },
        }) : null,

        imageEdit && editing && editing.attachments[imageEdit.index]
          && editing.attachments[imageEdit.index].kind === 'image' ? h(ImageEditorDialog, {
          key: editing.attachments[imageEdit.index].id,
          t,
          image: editing.attachments[imageEdit.index],
          onApply: next => {
            const index = imageEdit.index
            setEditing(current => {
              if (!current) return current
              const attachments = current.attachments.map((attachment, position) => (
                position === index ? next : attachment
              ))
              return Object.assign({}, current, { attachments })
            })
            setImageEdit(null)
          },
          onCancel: () => { setImageEdit(null) },
        }) : null,

        schedule ? h(ScheduleDialog, {
          key: schedule.record.id,
          t,
          draft: schedule.record,
          initialValue: schedule.value,
          onSave: value => { scheduleDraft(schedule.record, value) },
          onClear: () => { clearSchedule(schedule.record) },
          onCancel: () => { setSchedule(null) },
        }) : null,

        confirm ? h(ConfirmDialog, {
          key: 'confirm',
          t,
          title: confirm.title,
          text: confirm.text,
          actionLabel: confirm.actionLabel,
          actionDanger: false,
          onConfirm: () => {
            const record = confirm.record
            setConfirm(null)
            setPanelOpen(false)
            void deliverDraft(record, { force: true })
          },
          onCancel: () => { setConfirm(null) },
        }) : null,

        toast ? h(React.Fragment, { key: 'toast' }, createPortal(h('div', {
          className: 'dcd-toast',
          role: 'status',
          'aria-live': 'polite',
        }, toast.text), document.body)) : null)
    }

    /* ------------------------------------------------------------- surfaces ---- */

    function DraftsPanel({ t, drafts, onClose, onOpenMenu }) {
      return h(Modal, {
        t,
        title: t('panel.title'),
        subtitle: t('panel.subtitle', { count: drafts.length }),
        onClose,
        wide: true,
        footer: h('button', { type: 'button', className: 'dcd-btn', onClick: onClose }, t('action.close')),
      },
      drafts.length === 0
        ? h(EmptyHint, { key: 'empty' }, t('panel.empty'))
        : h('div', { key: 'list', className: 'dcd-list' }, drafts.map(record => h(DraftItem, {
          key: record.id,
          t,
          record,
          onOpenMenu,
        }))),
      drafts.length > 0 ? h('div', { key: 'hint', className: 'dcd-hint' }, t('panel.hint')) : null)
    }

    function DraftItem({ t, record, onOpenMenu }) {
      const openAt = (x, y) => { onOpenMenu(record, x, y) }
      return h('article', {
        className: 'dcd-item',
        tabIndex: 0,
        onContextMenu: event => {
          event.preventDefault()
          event.stopPropagation()
          openAt(event.clientX, event.clientY)
        },
        onKeyDown: event => {
          if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
            event.preventDefault()
            const rect = event.currentTarget.getBoundingClientRect()
            openAt(rect.right - 8, rect.top + 8)
          }
        },
      },
      h('div', { className: 'dcd-text' + (record.text.trim() === '' ? ' dcd-muted' : '') },
        record.text.trim() === '' ? t('draft.attachmentsOnly') : record.text),
      record.attachments.length > 0
        ? h('div', { className: 'dcd-attachments' }, record.attachments.map(attachment => (
          attachment.kind === 'image'
            ? h(Thumb, { key: attachment.id, blob: attachment.blob })
            : h('span', {
              key: attachment.id,
              className: 'dcd-file-chip',
              title: attachment.name,
            },
            h(IconFile, { size: 14 }),
            h('span', { className: 'dcd-file-name' }, attachment.name),
            h('span', { className: 'dcd-file-size' }, formatBytes(attachment.blob ? attachment.blob.size : 0)))
        )))
        : null,
      h('div', { className: 'dcd-meta' },
        h('span', null, t('draft.savedAt', { time: formatTime(record.createdAt) })),
        record.scheduledAt
          ? h('span', { className: 'dcd-scheduled' }, t('draft.scheduledAt', { time: formatDateTime(record.scheduledAt) }))
          : null,
        h('button', {
          type: 'button',
          className: 'dcd-iconbtn dcd-more',
          'aria-label': t('draft.actions'),
          title: t('draft.actions'),
          onClick: event => {
            event.stopPropagation()
            const rect = event.currentTarget.getBoundingClientRect()
            openAt(rect.left, rect.bottom + 4)
          },
        }, h(IconMore, { size: 15 }))))
    }

    function EditDraftDialog({
      t, draft, onChangeText, onRemoveAttachment, onAddAttachments, onEditImage, onSave, onCancel,
    }) {
      const textRef = useRef(null)
      const photoRef = useRef(null)
      const fileRef = useRef(null)
      useEffect(() => {
        if (textRef.current) {
          try { textRef.current.focus({ preventScroll: true }) } catch (_error) { /* ignore */ }
        }
      }, [])
      const pick = files => {
        const picked = files ? Array.from(files) : []
        if (picked.length > 0) onAddAttachments(picked)
      }
      return h(Modal, {
        t,
        title: t('edit.title'),
        onClose: onCancel,
        footer: [
          h('button', {
            key: 'cancel',
            type: 'button',
            className: 'dcd-btn',
            onClick: onCancel,
          }, t('action.cancel')),
          h('button', {
            key: 'save',
            type: 'button',
            className: 'dcd-btn dcd-primary',
            onClick: onSave,
          }, t('action.save')),
        ],
      },
      h('div', { key: 'text', className: 'dcd-field' },
        h('label', { htmlFor: 'dcd-edit-text' }, t('edit.text')),
        h('textarea', {
          id: 'dcd-edit-text',
          ref: textRef,
          className: 'dcd-textarea',
          value: draft.text,
          placeholder: t('edit.placeholder'),
          onChange: event => { onChangeText(event.target.value) },
        })),
      h('div', { key: 'attachments-label', className: 'dcd-field dcd-field-row' },
        h('label', null, t('edit.attachments')),
        h('div', { className: 'dcd-attach-actions' },
          h('button', {
            type: 'button',
            className: 'dcd-btn',
            onClick: () => { if (photoRef.current) photoRef.current.click() },
          }, t('edit.addPhoto')),
          h('button', {
            type: 'button',
            className: 'dcd-btn',
            onClick: () => { if (fileRef.current) fileRef.current.click() },
          }, t('edit.addFiles')),
          h('input', {
            ref: photoRef,
            type: 'file',
            accept: 'image/*',
            multiple: true,
            hidden: true,
            onChange: event => {
              const picked = event.target.files
              event.target.value = ''
              pick(picked)
            },
          }),
          h('input', {
            ref: fileRef,
            type: 'file',
            multiple: true,
            hidden: true,
            onChange: event => {
              const picked = event.target.files
              event.target.value = ''
              pick(picked)
            },
          }))),
      draft.attachments.length === 0
        ? h('div', { key: 'no-attachments', className: 'dcd-hint' }, t('edit.noAttachments'))
        : h('div', { key: 'attachments', className: 'dcd-editor-images' }, draft.attachments.map(attachment => (
          attachment.kind === 'image'
            ? h('div', { key: attachment.id, className: 'dcd-editor-image' },
              h(Thumb, { blob: attachment.blob, className: 'dcd-thumb' }),
              h('span', { className: 'dcd-image-name', title: attachment.name }, attachment.name),
              h('button', {
                type: 'button',
                className: 'dcd-btn',
                onClick: () => { onEditImage(attachment.id) },
              }, t('edit.imageEdit')),
              h('button', {
                type: 'button',
                className: 'dcd-btn dcd-danger',
                onClick: () => { onRemoveAttachment(attachment.id) },
              }, t('edit.remove')))
            : h('div', { key: attachment.id, className: 'dcd-editor-file' },
              h(IconFile, { size: 18 }),
              h('span', { className: 'dcd-file-name', title: attachment.name }, attachment.name),
              h('span', { className: 'dcd-file-size' }, formatBytes(attachment.blob ? attachment.blob.size : 0)),
              h('button', {
                type: 'button',
                className: 'dcd-btn dcd-danger',
                onClick: () => { onRemoveAttachment(attachment.id) },
              }, t('edit.remove')))
        ))))
    }

    function ImageEditorDialog({ t, image, onApply, onCancel }) {
      const canvasRef = useRef(null)
      const baseRef = useRef(null)
      const originalRef = useRef(null)
      const layoutRef = useRef({ cw: 1, ch: 1, scale: 1 })
      const dragRef = useRef(null)
      const [ready, setReady] = useState(false)
      const [tick, setTick] = useState(0)
      const [crop, setCrop] = useState(null)
      const [busy, setBusy] = useState(false)
      const [error, setError] = useState('')

      useEffect(() => {
        let cancelled = false
        let url = ''
        try {
          url = URL.createObjectURL(image.blob)
        } catch (_error) {
          setReady(true)
          return undefined
        }
        const element = new Image()
        element.onload = () => {
          if (cancelled) return
          try {
            const max = 4096
            const ratio = Math.min(1, max / Math.max(element.naturalWidth, element.naturalHeight))
            const canvas = document.createElement('canvas')
            canvas.width = Math.max(1, Math.round(element.naturalWidth * ratio))
            canvas.height = Math.max(1, Math.round(element.naturalHeight * ratio))
            canvas.getContext('2d').drawImage(element, 0, 0, canvas.width, canvas.height)
            baseRef.current = canvas
            originalRef.current = canvas
            setReady(true)
          } catch (_error) {
            setError(t('toast.captureFailed'))
            setReady(true)
          }
        }
        element.onerror = () => {
          if (cancelled) return
          setError(t('toast.captureFailed'))
          setReady(true)
        }
        element.src = url
        return () => {
          cancelled = true
          try { URL.revokeObjectURL(url) } catch (_error) { /* nothing to revoke */ }
        }
      }, [image.blob])

      useEffect(() => {
        if (!ready) return
        const canvas = canvasRef.current
        const base = baseRef.current
        if (!canvas || !base) return
        const availableWidth = Math.min(720, Math.max(240, window.innerWidth - 120))
        const availableHeight = Math.min(520, Math.max(180, window.innerHeight - 300))
        const scale = Math.min(availableWidth / base.width, availableHeight / base.height, 1)
        const cssWidth = Math.max(1, Math.round(base.width * scale))
        const cssHeight = Math.max(1, Math.round(base.height * scale))
        const dpr = Math.min(2, window.devicePixelRatio || 1)
        canvas.width = Math.max(1, Math.round(cssWidth * dpr))
        canvas.height = Math.max(1, Math.round(cssHeight * dpr))
        canvas.style.width = cssWidth + 'px'
        canvas.style.height = cssHeight + 'px'
        const context = canvas.getContext('2d')
        context.setTransform(dpr, 0, 0, dpr, 0, 0)
        context.clearRect(0, 0, cssWidth, cssHeight)
        context.drawImage(base, 0, 0, cssWidth, cssHeight)
        layoutRef.current = { cw: cssWidth, ch: cssHeight, scale }
        if (crop && crop.w >= 4 && crop.h >= 4) {
          context.fillStyle = 'rgba(0, 0, 0, 0.45)'
          context.fillRect(0, 0, cssWidth, cssHeight)
          const sourceX = crop.x / scale
          const sourceY = crop.y / scale
          const sourceW = crop.w / scale
          const sourceH = crop.h / scale
          context.drawImage(base, sourceX, sourceY, sourceW, sourceH, crop.x, crop.y, crop.w, crop.h)
          context.strokeStyle = 'rgba(255, 255, 255, 0.95)'
          context.lineWidth = 1.5
          context.strokeRect(crop.x + 0.75, crop.y + 0.75, Math.max(0, crop.w - 1.5), Math.max(0, crop.h - 1.5))
        }
      }, [ready, tick, crop])

      const pointOf = event => {
        const canvas = canvasRef.current
        if (!canvas) return { x: 0, y: 0 }
        const rect = canvas.getBoundingClientRect()
        return { x: event.clientX - rect.left, y: event.clientY - rect.top }
      }

      const onPointerDown = event => {
        if (event.button !== 0) return
        event.preventDefault()
        const point = pointOf(event)
        dragRef.current = point
        setCrop({ x: point.x, y: point.y, w: 0, h: 0 })
        try { event.currentTarget.setPointerCapture(event.pointerId) } catch (_error) { /* optional */ }
      }

      const onPointerMove = event => {
        const origin = dragRef.current
        if (!origin) return
        event.preventDefault()
        const point = pointOf(event)
        const layout = layoutRef.current
        const x = Math.max(0, Math.min(origin.x, point.x, layout.cw))
        const y = Math.max(0, Math.min(origin.y, point.y, layout.ch))
        const w = Math.min(Math.abs(point.x - origin.x), layout.cw - x)
        const h = Math.min(Math.abs(point.y - origin.y), layout.ch - y)
        setCrop({ x, y, w, h })
      }

      const onPointerUp = () => {
        dragRef.current = null
        setCrop(current => (current && current.w >= 8 && current.h >= 8 ? current : null))
      }

      const transform = (rotateDegrees, flip) => {
        const base = baseRef.current
        if (!base) return
        try {
          const swapped = Math.abs(rotateDegrees) === 90
          const canvas = document.createElement('canvas')
          canvas.width = swapped ? base.height : base.width
          canvas.height = swapped ? base.width : base.height
          const context = canvas.getContext('2d')
          context.translate(canvas.width / 2, canvas.height / 2)
          if (rotateDegrees) context.rotate((rotateDegrees * Math.PI) / 180)
          if (flip) context.scale(-1, 1)
          context.drawImage(base, -base.width / 2, -base.height / 2)
          baseRef.current = canvas
          setCrop(null)
          setTick(value => value + 1)
        } catch (_error) {
          setError(t('toast.captureFailed'))
        }
      }

      const reset = () => {
        if (!originalRef.current) return
        baseRef.current = originalRef.current
        setCrop(null)
        setTick(value => value + 1)
      }

      const apply = async () => {
        const base = baseRef.current
        if (!base || busy) return
        setBusy(true)
        setError('')
        try {
          let output = base
          if (crop && crop.w >= 8 && crop.h >= 8) {
            const scale = layoutRef.current.scale || 1
            const sourceX = Math.max(0, Math.floor(crop.x / scale))
            const sourceY = Math.max(0, Math.floor(crop.y / scale))
            const sourceW = Math.max(1, Math.min(base.width - sourceX, Math.round(crop.w / scale)))
            const sourceH = Math.max(1, Math.min(base.height - sourceY, Math.round(crop.h / scale)))
            const canvas = document.createElement('canvas')
            canvas.width = sourceW
            canvas.height = sourceH
            canvas.getContext('2d').drawImage(base, sourceX, sourceY, sourceW, sourceH, 0, 0, sourceW, sourceH)
            output = canvas
          }
          const blob = await new Promise(resolve => output.toBlob(resolve, 'image/png'))
          if (!blob) throw new Error('empty image')
          onApply({
            id: image.id,
            kind: 'image',
            blob,
            type: 'image/png',
            name: pngNameFor(image.name),
          })
        } catch (_error) {
          setError(t('toast.captureFailed'))
          setBusy(false)
        }
      }

      return h(Modal, {
        t,
        title: t('image.title'),
        subtitle: image.name,
        onClose: busy ? () => {} : onCancel,
        footer: [
          h('button', {
            key: 'cancel',
            type: 'button',
            className: 'dcd-btn',
            onClick: onCancel,
            disabled: busy,
          }, t('action.cancel')),
          h('button', {
            key: 'apply',
            type: 'button',
            className: 'dcd-btn dcd-primary',
            onClick: () => { void apply() },
            disabled: busy || !ready || !!error,
          }, busy ? t('image.busy') : t('image.apply')),
        ],
      },
      h('div', { key: 'tools', className: 'dcd-tools' },
        h('button', { type: 'button', className: 'dcd-btn', onClick: () => transform(-90, false), disabled: !ready },
          h(IconRotateLeft, { size: 14 }), ' ', t('image.rotateLeft')),
        h('button', { type: 'button', className: 'dcd-btn', onClick: () => transform(90, false), disabled: !ready },
          h(IconRotateRight, { size: 14 }), ' ', t('image.rotateRight')),
        h('button', { type: 'button', className: 'dcd-btn', onClick: () => transform(0, true), disabled: !ready },
          h(IconFlip, { size: 14 }), ' ', t('image.flip')),
        h('button', { type: 'button', className: 'dcd-btn', onClick: reset, disabled: !ready },
          t('image.reset'))),
      h('div', { key: 'hint', className: 'dcd-crop-hint' }, t('image.cropHint')),
      error ? h('div', { key: 'error', className: 'dcd-error' }, error) : null,
      h('div', { key: 'canvas', className: 'dcd-canvas-wrap' },
        h('canvas', {
          ref: canvasRef,
          className: 'dcd-canvas',
          onPointerDown,
          onPointerMove,
          onPointerUp,
          onPointerCancel: onPointerUp,
        })))
    }

    function ScheduleDialog({ t, draft, initialValue, onSave, onClear, onCancel }) {
      const [value, setValue] = useState(initialValue)
      const [error, setError] = useState('')
      const inputRef = useRef(null)
      useEffect(() => {
        if (inputRef.current) {
          try { inputRef.current.focus({ preventScroll: true }) } catch (_error) { /* ignore */ }
        }
      }, [])
      const submit = () => {
        const timestamp = parseLocalInput(value)
        if (timestamp === null || timestamp <= Date.now()) {
          setError(t('schedule.invalid'))
          return
        }
        onSave(value)
      }
      return h(Modal, {
        t,
        title: t('schedule.title'),
        subtitle: draft.text.trim() === '' ? t('draft.attachmentsOnly') : draft.text.slice(0, 80),
        onClose: onCancel,
        footer: [
          draft.scheduledAt ? h('button', {
            key: 'clear',
            type: 'button',
            className: 'dcd-btn dcd-danger',
            onClick: onClear,
          }, t('schedule.clear')) : null,
          h('button', {
            key: 'cancel',
            type: 'button',
            className: 'dcd-btn',
            onClick: onCancel,
          }, t('action.cancel')),
          h('button', {
            key: 'save',
            type: 'button',
            className: 'dcd-btn dcd-primary',
            onClick: submit,
          }, t('schedule.set')),
        ].filter(Boolean),
      },
      h('div', { key: 'field', className: 'dcd-field' },
        h('label', { htmlFor: 'dcd-schedule-input' }, t('schedule.label')),
        h('input', {
          id: 'dcd-schedule-input',
          ref: inputRef,
          className: 'dcd-input',
          type: 'datetime-local',
          value,
          onChange: event => {
            setValue(event.target.value)
            setError('')
          },
        })),
      h('div', { key: 'hint', className: 'dcd-hint' }, t('schedule.hint')),
      error ? h('div', { key: 'error', className: 'dcd-error' }, error) : null)
    }

    function ConfirmDialog({ t, title, text, actionLabel, actionDanger, onConfirm, onCancel }) {
      return h(Modal, {
        t,
        title,
        onClose: onCancel,
        footer: [
          h('button', {
            key: 'cancel',
            type: 'button',
            className: 'dcd-btn',
            onClick: onCancel,
          }, t('action.cancel')),
          h('button', {
            key: 'go',
            type: 'button',
            className: 'dcd-btn ' + (actionDanger ? 'dcd-danger' : 'dcd-primary'),
            onClick: onConfirm,
          }, actionLabel),
        ],
      }, h('div', { className: 'dcd-field' },
        h('div', { style: { fontSize: '13px', lineHeight: 1.6 } }, text)))
    }

    /* ------------------------------------------------------------- apply ---- */

    return {
      inject: ['slots', 'locale'],
      internals: {
        store,
        translate,
        deliverDraft,
        captureDraftAttachments,
        injectAttachments,
        rememberFiles,
        findCapturedFile,
        flushDue,
        handles,
        DraftsDock,
        DraftsPanel,
        DraftItem,
        EditDraftDialog,
        ImageEditorDialog,
        ScheduleDialog,
        ConfirmDialog,
        FloatingMenu,
      },
      apply(ctx) {
        try {
          ctx.effect(
            () => ctx.locale.register(NS, { en: DICT.en, zh: DICT.zh, ru: DICT.ru }),
            'dsh-composer-drafts: dictionaries',
          )
        } catch (error) {
          console.warn('[dsh-composer-drafts] locale dictionary rejected, falling back to built-in copy:', error)
        }
        try {
          serviceT = ctx.locale.bind(NS)
        } catch (_error) {
          serviceT = null
        }

        ctx.effect(() => {
          const onChange = event => {
            const target = event.target
            if (target && typeof target === 'object' && target.files) rememberFiles(target.files)
          }
          const onPaste = event => {
            if (event.clipboardData) rememberFiles(event.clipboardData.files)
          }
          const onDrop = event => {
            if (event.dataTransfer) rememberFiles(event.dataTransfer.files)
          }
          document.addEventListener('change', onChange, true)
          document.addEventListener('paste', onPaste, true)
          document.addEventListener('drop', onDrop, true)
          return () => {
            document.removeEventListener('change', onChange, true)
            document.removeEventListener('paste', onPaste, true)
            document.removeEventListener('drop', onDrop, true)
          }
        }, 'dsh-composer-drafts: attachment file capture')

        ctx.effect(() => {
          void store.load()
          const onWake = () => { void flushDue() }
          const timer = window.setInterval(onWake, 10000)
          window.addEventListener('focus', onWake)
          document.addEventListener('visibilitychange', onWake)
          return () => {
            window.clearInterval(timer)
            window.removeEventListener('focus', onWake)
            document.removeEventListener('visibilitychange', onWake)
          }
        }, 'dsh-composer-drafts: send-time timer')

        ctx.effect(
          () => ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
            name: 'conversation.input.right',
            id: 'dsh-composer-drafts',
            order: 10,
          }, DraftsDock)),
          'dsh-composer-drafts: composer drafts control',
        )
      },
    }
  },
})
