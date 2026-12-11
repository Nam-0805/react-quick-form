import { CircleCheck, RotateCcw } from "lucide-react";
import Button from "./Button";

function SummaryItem({ label, value }) {
  return (
    <div className="flex flex-col gap-1 py-3">
      <dt className="text-sm text-gray-500">{label}</dt>
      <dd className="break-words whitespace-pre-line text-gray-900">{value}</dd>
    </div>
  );
}

export default function SurveySummary({ data, onRestart }) {
  return (
    <div>
      <div className="flex flex-col gap-6 p-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <CircleCheck className="h-12 w-12 text-green-500" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-gray-900">
            ขอบคุณที่ทำแบบสำรวจ!
          </h2>
          <p className="text-sm text-gray-500">นี่คือข้อมูลที่คุณส่งมา</p>
        </div>

        <dl className="divide-y divide-gray-200 rounded-md border border-gray-200 bg-gray-50 px-4">
          <SummaryItem label="ชื่อ" value={data.name} />
          <SummaryItem label="อีเมล" value={data.email} />
          <SummaryItem label="หนังที่คุณชอบ" value={data.movie} />
          {data.comment && (
            <SummaryItem label="ความคิดเห็น" value={data.comment} />
          )}
        </dl>
      </div>

      <div className="flex justify-end border-t border-gray-200 px-6 py-4">
        <Button icon={RotateCcw} onClick={onRestart}>
          ทำแบบสำรวจใหม่
        </Button>
      </div>
    </div>
  );
}
