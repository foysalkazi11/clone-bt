type LogLevel = "log" | "verbose" | "debug" | "info" | "error";

export class Logger {
  private levelStyles: Record<LogLevel, string> = {
    log: "color: gray;",
    verbose: "color: teal;",
    debug: "color: purple;",
    info: "color: green;",
    error: "color: red; font-weight: bold;",
  };

  constructor(private context?: string) {}

  log = (...args: unknown[]) => this.print("log", args);
  verbose = (...args: unknown[]) => this.print("verbose", args);
  debug = (...args: unknown[]) => this.print("debug", args);
  info = (...args: unknown[]) => this.print("info", args);
  error = (...args: unknown[]) => this.print("error", args);

  private print(level: LogLevel, args: unknown[]) {
    const timestamp = new Date().toISOString();
    const context = this.context ? `[${this.context}]` : "";
    const label = `${timestamp} ${context} ${level.toUpperCase()}`;
    const style = this.levelStyles[level];

    const formattedArgs = args
      .map((arg) => {
        if (typeof arg === "object") {
          try {
            return JSON.stringify(arg, null, 2);
          } catch {
            return String(arg);
          }
        }
        return String(arg);
      })
      .join("\n");

    const fullMessage = `${label} ${formattedArgs}`;

    console.log(`%c${fullMessage}`, style);
  }
}
