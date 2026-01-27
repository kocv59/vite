import { setTimeout } from "node:timers/promises"

async function change() {
  await setTimeout(100)
  throw new Error("errorasync")
}

function errorpluginasync() {
  return {
    name: "errorpluginasync",
    handleHotUpdate: async () => {
      await change()
    }
  }
}

function errorpluginsync() {
  return {
    name: "errorpluginsync",
    handleHotUpdate: () => {
      throw new Error("errorsync")
    }
  }
}

export default {
  plugins: [
    errorpluginsync(),
    errorpluginasync(),
  ]
}

