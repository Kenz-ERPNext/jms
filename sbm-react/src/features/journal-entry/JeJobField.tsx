// The Job of a Journal Entry row: a Job dropdown and, once a job is chosen, a link
// that opens that job (the job window, as everywhere else in SBM).

import { ExportOutlined } from "@ant-design/icons";
import { Button, Flex, Tooltip } from "antd";

import LinkSelect from "@/components/LinkSelect";
import { useOpenDoc } from "@/features/doc-view/DocViewProvider";

interface Props {
	value?: string;
	onChange?: (value?: string) => void;
}

export default function JeJobField({ value, onChange }: Props) {
	const openDoc = useOpenDoc();
	return (
		<Flex align="center" gap={2}>
			<LinkSelect
				doctype="Job"
				placeholder="Job"
				style={{ width: 160 }}
				value={value}
				onChange={(v) => onChange?.(v)}
			/>
			{value && (
				<Tooltip title={`Open ${value}`}>
					<Button
						type="link"
						size="small"
						aria-label={`Open ${value}`}
						icon={<ExportOutlined />}
						onClick={() => openDoc("Job", value)}
					/>
				</Tooltip>
			)}
		</Flex>
	);
}
