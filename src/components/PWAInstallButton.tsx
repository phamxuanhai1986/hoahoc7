import { useState } from 'react';
import { CheckCircle2, Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
        {isInstallable ? 'Cài đặt ứng dụng' : 'Cài đặt web'}
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="pwa-install-title"
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  Cài đặt Hóa Học 7 dạng ứng dụng web
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Ứng dụng đã được đóng gói chuẩn web (PWA) và hỗ trợ mở nhanh ngay trên màn hình chính.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Đóng hướng dẫn cài đặt"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                <div className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Share className="w-4 h-4 text-brand" aria-hidden="true" />
                  Trên iPhone / iPad (Safari):
                </div>
                <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm leading-relaxed">
                  <li>
                    Nhấn nút <strong>Chia sẻ (Share)</strong> ở thanh công cụ Safari.
                  </li>
                  <li>
                    Cuộn xuống và chọn <strong>Thêm vào Màn hình chính (Add to Home Screen)</strong>.
                  </li>
                </ol>
              </div>
            ) : (
              <div className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Trên máy tính & Android (Chrome / Edge):
                </div>
                <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm leading-relaxed">
                  <li>
                    Mở trang web ở tab trình duyệt riêng (nếu đang xem trong khung xem trước).
                  </li>
                  <li>
                    Nhấn biểu tượng <strong>Cài đặt ứng dụng</strong> trên thanh địa chỉ hoặc vào menu trình duyệt →{' '}
                    <strong>Cài đặt Hóa Học 7</strong>.
                  </li>
                </ol>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Đã tích hợp Service Worker giúp tải nhanh và ôn bài ngay cả khi mất mạng.</span>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 text-sm font-semibold rounded-lg bg-brand text-white transition-colors"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}
    </>
  );
}
