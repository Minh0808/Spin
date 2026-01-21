import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface WorkPlanState {
  selectedYear: number
}

const initialState: WorkPlanState = {
  selectedYear: new Date().getFullYear()
}

const workPlanSlice = createSlice({
  name: 'workPlan',
  initialState,
  reducers: {
    setSelectedYear: (state, action: PayloadAction<number>) => {
      state.selectedYear = action.payload
    }
  }
})

export const { setSelectedYear } = workPlanSlice.actions
export default workPlanSlice.reducer
