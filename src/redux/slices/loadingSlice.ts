// redux/slices/loadingSlice.ts
import { createSlice } from '@reduxjs/toolkit'

interface LoadingState {
  activeLoadingCount: number
}

const initialState: LoadingState = {
  activeLoadingCount: 0
}

const loadingSlice = createSlice({
  name: 'loading',
  initialState,
  reducers: {
    startLoading(state) {
      state.activeLoadingCount += 1
    },
    stopLoading(state) {
      if (state.activeLoadingCount > 0) {
        state.activeLoadingCount -= 1
      }
    }
  }
})



export const { startLoading, stopLoading } = loadingSlice.actions
export default loadingSlice.reducer
