import { Department } from '@/types/department'
import { TaskStatus } from '@/types/task'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AppState {
  isHoveredSidebar: boolean
  isShowTimeSheet: boolean
  isShowSelectOrganization: boolean
  isShowModalRightAddDepartment: boolean
  isShowModalRightAddTeam: boolean
  isShowModalRightDetailsTeam: boolean
  isCreateDepartmentSuccess: boolean
  isCreateTeamSuccess: boolean
  isShowModalAddUserToDepartment: boolean
  selectOrganization: string
  orgIdOfPermission?: string
  isShowModalCreateUser: boolean
  isCreateUserSuccess: boolean
  isShowModalPermission: boolean
  isPermissionSuccess: boolean
  selectedEmployeeIdForPermission?: string
  selectedOrganizationOnUserPage?: string
  isShowModalTask: boolean
  isUpdateTaskSuccess: boolean
  isShowModalProject: boolean
  isUpdateProjectSuccess: boolean
  selectedTaskId?: string
  selectedProjectId?: string
  fileViewer: {
    isOpen: boolean
    fileUrl: string
    fileName?: string
  }
  isShowModalUpdateStatus: boolean
  selectedTaskStatusForUpdate?: string
  tempSelectedTaskStatusForUpdate?: string
  isAddUserToDepartmentSuccess: boolean
  selectedDepartment: Department | null
  selectedDepartmentId?: string | null
  selectedTeamId: string | null
  teamName: string | null
  teamCode: string | null
  departmentOfTeam: string | null
  isShowModalCenterAssignToOrg: boolean
  selectedUserId?: string
  isAddUserToOrganizationSuccess?: boolean
  isShowModalRequestJoinOrganization: boolean
  selectedUserRequestJoinOrganizationId?: string

  selectedTaskDetailForUpdate?: any
  selectedRequestJoinOrganizationId?: string
  taskStatus?: TaskStatus
  selectedMember: any
  isShowModalChangeDepartent: boolean
  selectedOrgsId: any
  progress?: number
}

const initialState: AppState = {
  isHoveredSidebar: false,
  isShowTimeSheet: true,
  isShowSelectOrganization: false,
  isShowModalRightAddDepartment: false,
  isCreateDepartmentSuccess: false,
  isCreateTeamSuccess: false,
  selectOrganization: '',
  orgIdOfPermission: '',
  isShowModalCenterAssignToOrg: false,
  isShowModalAddUserToDepartment: false,
  isShowModalRightAddTeam: false,
  isShowModalRightDetailsTeam: false,
  isShowModalCreateUser: false,
  isCreateUserSuccess: false,
  isShowModalPermission: false,
  isPermissionSuccess: false,
  teamName: null,
  teamCode: null,
  departmentOfTeam: null,
  selectedEmployeeIdForPermission: undefined,
  selectedOrganizationOnUserPage: undefined,
  isShowModalTask: false,
  isUpdateTaskSuccess: false,
  isShowModalProject: false,
  isUpdateProjectSuccess: false,
  selectedTaskId: undefined,
  selectedProjectId: undefined,
  isShowModalUpdateStatus: false,
  selectedTaskStatusForUpdate: undefined,
  tempSelectedTaskStatusForUpdate: undefined,
  fileViewer: {
    isOpen: false,
    fileUrl: '',
    fileName: ''
  },
  isAddUserToDepartmentSuccess: false,
  selectedDepartment: null,
  selectedDepartmentId: null,
  selectedTeamId: null,
  selectedUserId: undefined,
  isAddUserToOrganizationSuccess: false,
  isShowModalRequestJoinOrganization: false,
  selectedUserRequestJoinOrganizationId: undefined,
  selectedRequestJoinOrganizationId: undefined,
  selectedTaskDetailForUpdate: undefined,
  taskStatus: undefined,
  selectedMember: null,
  isShowModalChangeDepartent: false,
  selectedOrgsId: undefined
}

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    handleExpandSidebar(state) {
      state.isHoveredSidebar = true
    },
    handleCloseSidebar(state) {
      state.isHoveredSidebar = false
    },
    handleToggleSidebar(state) {
      state.isHoveredSidebar = !state.isHoveredSidebar
    },

    handleShowTimeSheet(state) {
      state.isShowTimeSheet = true
    },
    handleCloseTimeSheet(state) {
      state.isShowTimeSheet = false
    },
    hanleShowSelectOrganization(state) {
      state.isShowSelectOrganization = true
    },
    handleCloseSelectOrganization(state) {
      state.isShowSelectOrganization = false
    },
    handleShowModalRightAddDepartment(state, action: PayloadAction<string>) {
      state.isShowModalRightAddDepartment = true
      state.selectOrganization = action.payload
    },
    handleShowModalRightAddTeam(state, action: PayloadAction<{ department?: Department; organization?: string }>) {
      state.isShowModalRightAddTeam = true
      state.selectedDepartment = action.payload?.department || null
      state.selectOrganization = action.payload?.organization || ''
    },
    handleShowModalRightDetailsTeam(
      state,
      action: PayloadAction<{
        teamId: string
        teamName: string
        teamCode: string
        departmentOfTeam: string
      }>
    ) {
      state.isShowModalRightDetailsTeam = true
      state.departmentOfTeam = action.payload.departmentOfTeam
      state.selectedTeamId = action.payload.teamId
      state.teamName = action.payload.teamName
      state.teamCode = action.payload.teamCode
    },
    handleCloseModalRightAddDepartment(state) {
      state.isShowModalRightAddDepartment = false
      state.selectOrganization = ''
    },
    handleCloseModalRightAddTeam(state) {
      state.isShowModalRightAddTeam = false
      state.selectOrganization = ''
      state.selectedDepartmentId = ''
    },
    handleCloseModalRightDetailsTeam(state) {
      state.isShowModalRightDetailsTeam = false
      state.selectedTeamId = ''
      state.teamName = ''
      state.departmentOfTeam = ''
    },
    setIsCreateDepartmentSuccess(state, action: PayloadAction<boolean>) {
      state.isCreateDepartmentSuccess = action.payload
    },
    setIsTeamSuccess(state, action: PayloadAction<boolean>) {
      state.isCreateTeamSuccess = action.payload
    },
    handleShowModalCreateUser(state) {
      state.isShowModalCreateUser = true
    },
    handleCloseModalCreateUser(state) {
      state.isShowModalCreateUser = false
    },
    setIsCreateUserSuccess(state, action: PayloadAction<boolean>) {
      state.isCreateUserSuccess = action.payload
    },
    handleShowModalPermission(state, action: PayloadAction<string | undefined>) {
      state.isShowModalPermission = true
      if (action.payload) state.orgIdOfPermission = action.payload
    },
    handleCloseModalPermission(state) {
      state.isShowModalPermission = false
    },
    setIsPermissionSuccess(state, action: PayloadAction<boolean>) {
      state.isPermissionSuccess = action.payload
    },
    setSelectedEmployeeIdForPermission(state, action: PayloadAction<string | undefined>) {
      state.selectedEmployeeIdForPermission = action.payload
    },
    setSelectedOrganizationOnUserPage(state, action: PayloadAction<string | undefined>) {
      state.selectedOrganizationOnUserPage = action.payload
    },
    handleShowModalTask(state) {
      state.isShowModalTask = true
    },
    handleCloseModalTask(state) {
      state.isShowModalTask = false
    },
    setIsUpdateTaskSuccess(state, action: PayloadAction<boolean>) {
      state.isUpdateTaskSuccess = action.payload
    },
    handleShowModalProject(state) {
      state.isShowModalProject = true
    },
    handleCloseModalProject(state) {
      state.isShowModalProject = false
    },
    setIsUpdateProjectSuccess(state, action: PayloadAction<boolean>) {
      state.isUpdateProjectSuccess = action.payload
    },
    setSelectedTaskId(state, action: PayloadAction<string | undefined>) {
      state.selectedTaskId = action.payload
    },
    setSelectedProjectId(state, action: PayloadAction<string | undefined>) {
      state.selectedProjectId = action.payload
    },
    handleShowModalStatus(state) {
      state.isShowModalUpdateStatus = true
    },
    handleCloseModalStatus(state) {
      state.isShowModalUpdateStatus = false
    },
    openFileViewer(state, action: PayloadAction<{ fileUrl: string; fileName?: string }>) {
      state.fileViewer = {
        isOpen: true,
        fileUrl: action.payload.fileUrl,
        fileName: action.payload.fileName
      }
    },
    closeFileViewer(state) {
      state.fileViewer = {
        isOpen: false,
        fileUrl: '',
        fileName: ''
      }
    },
    setSelectedTaskStatusForUpdate: (state, action: PayloadAction<string | undefined>) => {
      state.selectedTaskStatusForUpdate = action.payload
    },
    setTempSelectedTaskStatusForUpdate: (state, action: PayloadAction<string | undefined>) => {
      state.tempSelectedTaskStatusForUpdate = action.payload
    },
    handleShowModalCenterAssignToOrg(state) {
      state.isShowModalCenterAssignToOrg = true
    },
    handleCloseModalCenterAssignToOrg(state) {
      state.isShowModalCenterAssignToOrg = false
    },

    handleShowModalAddUserToDepartment(state) {
      state.isShowModalAddUserToDepartment = true
    },
    handleCloseModalAddUserToDepartment(state) {
      state.isShowModalAddUserToDepartment = false
    },
    handleSelectedOrganization(state, action: PayloadAction<string>) {
      state.selectOrganization = action.payload
    },
    updateStatusAddUserToDepartment(state, action: PayloadAction<boolean>) {
      state.isAddUserToDepartmentSuccess = action.payload
    },
    handleSelectedDepartment(state, action: PayloadAction<string>) {
      state.selectedDepartmentId = action.payload
    },
    handleSelectedUser(state, action: PayloadAction<string>) {
      state.selectedUserId = action.payload
    },
    updateStatusAddUserToOrganization(state, action: PayloadAction<boolean>) {
      state.isAddUserToOrganizationSuccess = action.payload
    },
    handleShowModalRequestJoinOrganization(state) {
      state.isShowModalRequestJoinOrganization = true
    },
    handleCloseModalRequestJoinOrganization(state) {
      state.isShowModalRequestJoinOrganization = false
    },
    hanldeSelectedUserRequestJoinOrganization(state, action: PayloadAction<string | undefined>) {
      state.selectedUserRequestJoinOrganizationId = action.payload
    },
    handleSelectedRequestJoinOrganization(state, action: PayloadAction<string | undefined>) {
      state.selectedRequestJoinOrganizationId = action.payload
    },
    setSelectedTaskDetailForUpdate(state, action: PayloadAction<any | undefined>) {
      state.selectedTaskDetailForUpdate = action.payload
    },
    handleTaskStatusChange(state, action: PayloadAction<TaskStatus | undefined>) {
      state.taskStatus = action.payload
    },
    handleShowModalChangeDepartment(state) {
      state.isShowModalChangeDepartent = true
    },
    handleCloseModalChangeDepartment(state) {
      state.isShowModalChangeDepartent = false
    },
    setSelectedMember(state, action: PayloadAction<any>) {
      state.selectedMember = action.payload
    },
    setSelectedDepartmentId(state, action: PayloadAction<string>) {
      state.selectedDepartmentId = action.payload
    },
    setSelectedOrgsId(state, action: PayloadAction<string>) {
      state.selectedOrgsId = action.payload
    },
    setSelectedTaskProgressForUpdate: (state, action: PayloadAction<number | undefined>) => {
      state.progress = action.payload
    }
  }
})

const { actions, reducer: appReducer } = appSlice
export const {
  handleCloseSidebar,
  handleExpandSidebar,
  handleToggleSidebar,
  handleCloseTimeSheet,
  handleShowTimeSheet,
  handleCloseSelectOrganization,
  hanleShowSelectOrganization,
  handleCloseModalRightAddDepartment,
  handleShowModalRightAddDepartment,
  setIsCreateDepartmentSuccess,
  setIsTeamSuccess,
  setIsCreateUserSuccess,
  handleShowModalCreateUser,
  handleCloseModalCreateUser,
  handleCloseModalPermission,
  handleShowModalPermission,
  setIsPermissionSuccess,
  setSelectedEmployeeIdForPermission,
  setIsUpdateTaskSuccess,
  handleShowModalTask,
  handleCloseModalTask,
  setIsUpdateProjectSuccess,
  handleCloseModalProject,
  handleShowModalProject,
  openFileViewer,
  closeFileViewer,
  setSelectedTaskId,
  setSelectedProjectId,
  setSelectedOrganizationOnUserPage,
  handleShowModalStatus,
  handleCloseModalStatus,
  setSelectedTaskStatusForUpdate,
  setTempSelectedTaskStatusForUpdate,
  handleCloseModalCenterAssignToOrg,
  handleCloseModalRightDetailsTeam,
  handleShowModalRightDetailsTeam,
  handleShowModalCenterAssignToOrg,
  handleShowModalAddUserToDepartment,
  handleCloseModalAddUserToDepartment,
  handleShowModalRightAddTeam,
  handleCloseModalRightAddTeam,
  handleSelectedOrganization,
  updateStatusAddUserToDepartment,
  handleSelectedDepartment,
  handleSelectedUser,
  updateStatusAddUserToOrganization,
  handleShowModalRequestJoinOrganization,
  handleCloseModalRequestJoinOrganization,
  hanldeSelectedUserRequestJoinOrganization,
  handleSelectedRequestJoinOrganization,
  setSelectedTaskDetailForUpdate,
  handleTaskStatusChange,
  handleCloseModalChangeDepartment,
  handleShowModalChangeDepartment,
  setSelectedMember,
  setSelectedDepartmentId,
  setSelectedOrgsId,
  setSelectedTaskProgressForUpdate
} = actions
export default appReducer
