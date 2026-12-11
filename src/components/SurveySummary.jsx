import Button from "./Button";

function SummaryItem({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-sm text-gray-500">{label}</dt>
      <dd className="text-gray-900">{value}</dd>
    </div>
  );
}

export default function SurveySummary({ data, onRestart }) {
  return (
    <div className="flex flex-col gap-6 p-6">
      <h2 className="text-lg font-semibold text-gray-900">
        ขอบคุณที่ทำแบบสำรวจ!
      </h2>

      <dl className="flex flex-col gap-4">
        <SummaryItem label="ชื่อ" value={data.name} />
        <SummaryItem label="อีเมล" value={data.email} />
        <SummaryItem label="หนังที่คุณชอบ" value={data.movie} />
        {data.comment && (
          <SummaryItem label="ความคิดเห็น" value={data.comment} />
        )}
      </dl>

      <Button onClick={onRestart}>ทำแบบสำรวจใหม่</Button>
    </div>
  );
}
