export type LocationResult =
  | { ok: true; lat: number; lng: number }
  | { ok: false; error: string };

export function getCurrentLocation(): Promise<LocationResult> {
  return new Promise((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve({ ok: false, error: "お使いのブラウザは位置情報に対応していません。" });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({ ok: true, lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      (err) => {
        let error: string;
        switch (err.code) {
          case 1:
            error = "位置情報の利用が拒否されました。ブラウザの設定から許可してください。";
            break;
          case 2:
            error = "現在地を取得できませんでした。再度お試しください。";
            break;
          case 3:
            error = "位置情報の取得がタイムアウトしました。再度お試しください。";
            break;
          default:
            error = "位置情報が取得できませんでした。再度お試しください。";
        }
        resolve({ ok: false, error });
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  });
}
