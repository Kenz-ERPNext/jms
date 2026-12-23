// Journal Entry rows: an amount typed in a row clears the row's other side and puts
// the balancing amount in the next row (debit 100 → next row credit 100), as long as
// that row is empty or still holds the amount filled in for it, not one typed by hand.

import type { FormInstance } from "antd";
import { useRef, type Key } from "react";

import { balancingAmount, type JeRow } from "./journalEntry";

const amounts = (r?: JeRow) => `${Number(r?.debit) || 0}/${Number(r?.credit) || 0}`;

export function useNextRowBalance(form: FormInstance) {
	/** The amounts filled in for a row (by its list key), until they are typed over. */
	const autoFilled = useRef(new Map<Key, string>());

	return (
		i: number,
		other: "debit" | "credit",
		value: number | null,
		fields: { key: Key }[],
	) => {
		if (value) form.setFieldValue(["accounts", i, other], null);
		const next = fields[i + 1];
		if (!next) return;
		const rows: JeRow[] = form.getFieldValue("accounts") ?? [];
		const current = rows[i + 1];
		const empty = !Number(current?.debit) && !Number(current?.credit);
		if (!empty && autoFilled.current.get(next.key) !== amounts(current)) return;
		const balance = balancingAmount(rows, i + 1);
		form.setFieldValue(["accounts", i + 1, "debit"], balance.debit);
		form.setFieldValue(["accounts", i + 1, "credit"], balance.credit);
		autoFilled.current.set(next.key, amounts(balance));
	};
}
