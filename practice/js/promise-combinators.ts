import { error } from "node:console"

export function promiseAll<T>(values: Iterable<T | PromiseLike<T>>): Promise<T[]> {
  return new Promise((res, rej) => {
    const items = Array.from(values)
    const output: T[] = []
    let count = 0

    if (!items.length) {
      return res([])
    }

    items.forEach((v, i) => {
      Promise.resolve(v).then((response) => {
        output[i] = response
        count++
        if (count === items.length) {
          res(output)
        }
      }).catch((reason) => rej(reason))
    })
  })
}

export type SettledResult<T> =
  | { status: "fulfilled"; value: T }
  | { status: "rejected"; reason: unknown };

export function promiseAllSettled<T>(
  values: Iterable<T | PromiseLike<T>>,
): Promise<SettledResult<T>[]> {
  return new Promise((res) => {
    let count = 0
    const output: SettledResult<T>[] = []
    const items = Array.from(values)

    if (!items.length) {
      return res([])
    }

    items.forEach((v, i) => {
      Promise.resolve(v).then((response) => {
        output[i] = { status: "fulfilled", value: response }
      }).catch((reason) => {
        output[i] = { status: "rejected", reason }
      }).finally(() => {
        count++
        if (count === items.length) {
          res(output)
        }
      })
    })
  })
}

export function promiseAny<T>(values: Iterable<T | PromiseLike<T>>): Promise<T> {
  return new Promise((res, rej) => {
    const items = Array.from(values)
    let rejections = 0
    const errors = []

    if (!items.length) {
      return rej(new AggregateError([]))
    }

    items.forEach((v, i) => {
      Promise.resolve(v).then((response) => {
        res(response)
      }).catch((reason) => {
        errors[i] = reason
        rejections++
        if (rejections === items.length) {
          const err = new AggregateError(errors, "All promises were rejected")
          rej(err)
        }
      })
    })
  })
}

export function promiseRace<T>(values: Iterable<T | PromiseLike<T>>): Promise<T> {
  return new Promise((res, rej) => {
    const items = Array.from(values)

    items.forEach((v) => {
      Promise.resolve(v).then((response) => {
        res(response)
      }).catch((reason) => rej(reason))
    })
  })
}
