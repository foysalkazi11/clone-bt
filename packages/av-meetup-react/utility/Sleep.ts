export class Sleep {
  static ms(time: number) {
    if (time < 0) throw new Error("Sleep time must be greater than 0");
    return new Promise((resolve) => setTimeout(resolve, time));
  }
  static seconds(time: number) {
    return this.ms(time * 1000);
  }

  static minutes(time: number) {
    return this.seconds(time * 60);
  }
}
