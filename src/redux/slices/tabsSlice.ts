import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Tab {
  key: string
  label: string
  closable?: boolean
}

interface TabsState {
  tabs: Tab[]
  activeKey: string
}

const initialState: TabsState = {
  tabs: [
    {
      key: 'list',
      label: 'Danh sách dự án',
      closable: false
    },
    {
      key: 'templates',
      label: 'Mẫu dự án',
      closable: false
    }
  ],
  activeKey: 'list'
}

const tabsSlice = createSlice({
  name: 'tabs',
  initialState,
  reducers: {
    addTab: (state, action: PayloadAction<Tab>) => {
      const newTab = action.payload
      const existingTab = state.tabs.find((tab) => tab.key === newTab.key)

      if (!existingTab) {
        state.tabs.push(newTab)
      }
    },

    removeTab: (state, action: PayloadAction<string>) => {
      const keyToRemove = action.payload

      if (keyToRemove === 'list' || keyToRemove === 'templates') {
        return
      }

      state.tabs = state.tabs.filter((tab) => tab.key !== keyToRemove)

      if (state.activeKey === keyToRemove) {
        state.activeKey = 'list'
      }
    },

    setActiveTab: (state, action: PayloadAction<string>) => {
      state.activeKey = action.payload
    },

    reorderTabs: (state, action: PayloadAction<Tab[]>) => {
      const fixedTabs = [
        { key: 'list', label: 'Danh sách dự án', closable: false },
        { key: 'templates', label: 'Mẫu dự án', closable: false }
      ]

      const dynamicTabs = action.payload.filter((tab) => tab.key !== 'list' && tab.key !== 'templates')

      state.tabs = [...fixedTabs, ...dynamicTabs]
    },

    updateTabLabel: (state, action: PayloadAction<{ key: string; label: string }>) => {
      const { key, label } = action.payload
      const tab = state.tabs.find((tab) => tab.key === key)
      if (tab) {
        tab.label = label
      }
    },

    resetTabs: () => initialState
  }
})

export const { addTab, removeTab, setActiveTab, reorderTabs, updateTabLabel, resetTabs } = tabsSlice.actions

export default tabsSlice.reducer
