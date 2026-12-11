
import {
  formatInr,
  type Bilty,
  type Letterhead,
  type LrCopy,
} from "@/lib/company";

export function LrPaper({
  bilty,
  letterhead,
  copy,
}: {
  bilty: Bilty;
  letterhead: Letterhead;
  copy: LrCopy;
}) {
  const hideFreight = copy === "Driver";
  const total = Number(bilty.freight) + Number(bilty.otherCharges || 0);
  const balance = Math.max(0, total - Number(bilty.advance));

  return (
    <div className="lrpaper print-sheet">
      <div className="lr-top">
        <div className="lr-brand-block">
          {letterhead.logoUrl ? (
                  <img className="lr-logo" src={letterhead.logoUrl} alt={letterhead.name} />
          ) : (
            <div className="lr-logo-fallback">
              {letterhead.name
                .split(" ")
                .map((w) => w[0])
                .slice(0, 2)
                .join("")
                .toUpperCase()}
            </div>
          )}
          <div>
            <div className="lr-company">{letterhead.name}</div>
            {letterhead.contactName && (
              <div>
                <b>Authorised by:</b> {letterhead.contactName}
              </div>
            )}
            <div>{letterhead.address || "—"}</div>
            <div>
              Phone: {letterhead.phone || "—"} · GSTIN: {letterhead.gstin || "—"}
            </div>
            <div>Email: {letterhead.email || "—"}</div>
          </div>
        </div>
        <div className="lr-title">
          <b>GOODS CONSIGNMENT NOTE</b>
          <strong>BILTY / LORRY RECEIPT</strong>
          <span>
            {copy} Copy{copy === "Driver" ? " · Freight hidden" : ""}
          </span>
        </div>
      </div>

      <div className="lr-number">
        <span>
          <b>LR no.:</b> {bilty.lrNumber}
        </span>
        <span>
          <b>Date:</b> {bilty.issueDate || "—"}
        </span>
        <span>
          <b>Trip:</b> {bilty.tripRef || "—"}
        </span>
      </div>

      <div className="lr-parties">
        <div>
          <b>CONSIGNOR</b>
          <p>{bilty.consignor}</p>
          {bilty.consignorAddress && <span>{bilty.consignorAddress}</span>}
          {bilty.consignorGstin && <span>GSTIN: {bilty.consignorGstin}</span>}
        </div>
        <div>
          <b>CONSIGNEE</b>
          <p>{bilty.consignee}</p>
          {bilty.consigneeAddress && <span>{bilty.consigneeAddress}</span>}
          {bilty.consigneeGstin && <span>GSTIN: {bilty.consigneeGstin}</span>}
        </div>
      </div>

      <div className="lr-grid">
        <div>
          <b>From</b>
          <span>{bilty.origin || "—"}</span>
        </div>
        <div>
          <b>To</b>
          <span>{bilty.destination || "—"}</span>
        </div>
        <div>
          <b>Truck</b>
          <span>{bilty.truck || "—"}</span>
        </div>
        <div>
          <b>Transporter</b>
          <span>{bilty.transporter || "—"}</span>
        </div>
        <div>
          <b>Driver</b>
          <span>{bilty.driver || "—"}</span>
        </div>
        <div>
          <b>Driver phone</b>
          <span>{bilty.driverPhone || "—"}</span>
        </div>
        <div>
          <b>E-way bill</b>
          <span>{bilty.eway || "—"}</span>
        </div>
        <div>
          <b>Payment terms</b>
          <span>{bilty.paidBy}</span>
        </div>
        {bilty.billingParty && <div><b>Billing party</b><span>{bilty.billingParty}</span></div>}
        {bilty.declaredValue ? <div><b>Declared value</b><span>{formatInr(bilty.declaredValue)}</span></div> : null}
      </div>

      <table className="lr-goods">
        <thead>
          <tr>
            <th>Goods</th>
            <th>Packages</th>
            <th>Weight</th>
            {!hideFreight && <th>Freight</th>}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{bilty.goodsDesc || "—"}</td>
            <td>{bilty.packages || "—"}</td>
            <td>{bilty.weight || "—"}</td>
            {!hideFreight && <td>{formatInr(bilty.freight)}</td>}
          </tr>
        </tbody>
      </table>

      {!hideFreight && (
        <div className="lr-finance">
          <div>
            <div>Remarks: {bilty.remarks || "—"}</div>
            <div>Invoice ref: {bilty.invoiceRef || "—"}</div>
          </div>
          <div className="lr-amounts">
            <span>
              Freight: <b>{formatInr(bilty.freight)}</b>
            </span>
            <span>
              Other charges: <b>{formatInr(bilty.otherCharges || 0)}</b>
            </span>
            <span>
              Total: <b>{formatInr(total)}</b>
            </span>
            <span>
              Advance: <b>{formatInr(bilty.advance)}</b>
            </span>
            <span>
              Balance: <b>{formatInr(balance)}</b>
            </span>
          </div>
        </div>
      )}

      <div className="lr-declaration">
        {letterhead.letterheadNote ||
          "Subject to company terms of carriage. Goods accepted as per declarations."}
      </div>
      <div className="lr-sign">
        <div>Consignor</div>
        <div>Driver</div>
        <div>
          Authorised signatory
          {letterhead.contactName ? (
            <div style={{ marginTop: 4, fontWeight: 800 }}>{letterhead.contactName}</div>
          ) : null}
        </div>
      </div>
      <div className="lr-foot">
        {letterhead.productName} · {letterhead.name}
        {letterhead.contactName ? ` · ${letterhead.contactName}` : ""}
      </div>
    </div>
  );
}
