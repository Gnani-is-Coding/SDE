export type User = {
    readonly id: string,
    name: string,
    email?: string
}

const user: User = {
    id: "230832",
    name: "Gnani",
}
// @ts-expect-error
user.id = "4"

const formatValue = (value: string | number): string => {
    if (typeof value === "number") {
        return value.toFixed(2)
    }
    return value.trim().toUpperCase()
}

type RequestState = { status: State.LOADING } | { status: State.SUCCESS, data: User[] } | { status: State.ERROR, message: string }

enum State {
    LOADING = "loading",
    SUCCESS = "success",
    ERROR = "error"
}

const renderState = (state: RequestState): string => {
    switch (state.status) {
        case State.LOADING:
            return "Loading..."
        case State.SUCCESS:
            return `${state.data.length} users`
        case State.ERROR:
            return `Error: ${state.message}`
        default: {
            const unhandled: never = state
            return unhandled
        }
    }
}

const isUser = (value: unknown): value is User => {
    return (value !== null && typeof value === "object" &&
        "id" in value && typeof value.id === "string" &&
        "name" in value && typeof value.name === "string"
        && (!("email" in value) || typeof value.email === "string"))
}

const parseUser = (json: string): User | null => {
    try {
        const parsed: unknown = JSON.parse(json)
        return isUser(parsed) ? parsed : null
    } catch {
        return null
    }
}