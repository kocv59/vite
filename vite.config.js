import { setTimeout } from "node:timers/promises"

async function change() {
  await setTimeout(100)
  throw new Error("errorplugin error")
}

function errorplugin() {
  return {
    name: "errorplugin",
    configureServer(server) {
      server.watcher.add("./watcher")
      server.watcher.on("change", change)
    }
  }
}

export default {
  plugins: [
    errorplugin()
  ]
}

