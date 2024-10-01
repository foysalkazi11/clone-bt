async function promise(callback: any) {
  try {
    const res = await callback();
    return [null, res];
  } catch (err) {
    return [err, null];
  }
}
