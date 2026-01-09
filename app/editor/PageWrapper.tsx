import { PAGE_WIDTH, PAGE_HEIGHT, PAGE_PADDING } from './constants';

interface PageWrapperProps {
  children: React.ReactNode;
  index: number;
}

export default function PageWrapper({ children, index }: PageWrapperProps) {
  return (
    <div className="flex justify-center w-full my-12">
      <div
        className="relative bg-white shadow-2xl border border-gray-200 rounded-sm"
        style={{
          width: `${PAGE_WIDTH}px`,
          minHeight: `${PAGE_HEIGHT}px`,
          height: 'auto',
        }}
      >
        <div
          className="text-black leading-[1.75] text-[16px] font-serif"
          style={{
            padding: `${PAGE_PADDING}px`,
            minHeight: `${PAGE_HEIGHT - PAGE_PADDING * 2}px`,
          }}
        >
          {children}
        </div>

        <div className="absolute bottom-3 right-6 text-xs text-gray-500 select-none">
          Page {index + 1}
        </div>
      </div>
    </div>
  );
}