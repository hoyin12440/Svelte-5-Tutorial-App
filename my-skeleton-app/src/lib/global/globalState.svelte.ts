export const counter = $state(
    { count: 0
     }
)

export const authState = $state<{
    user: any,
    isAuthenticated: boolean
}>({
    user: null as unknown,
    isAuthenticated: false
})

export function setAuthState(user: any, isAuthenticated: boolean) {
    authState.user = user
    authState.isAuthenticated = isAuthenticated
}