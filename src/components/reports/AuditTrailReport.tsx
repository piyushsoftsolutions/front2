import { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Printer, Download, Calendar, Shield } from "lucide-react";
import { useGetUserLogsQuery } from "../../features/reports/api/reportsApi";

interface AuditTrailReportProps {
	onClose: () => void;
}

export function AuditTrailReport({ onClose }: AuditTrailReportProps) {
	const [fromDate, setFromDate] = useState(
		new Date(new Date().setDate(new Date().getDate() - 7))
			.toISOString()
			.split("T")[0]
	);
	const [toDate, setToDate] = useState(new Date().toISOString().split("T")[0]);
	const [showPrint, setShowPrint] = useState(false);
	const { data: userLogsData } = useGetUserLogsQuery({ fromDate, toDate });
	const userMeta = userLogsData?.data?.meta || {};
	const auditLogs = userLogsData?.data?.logs || [];
	// console.log("Fetched User Logs:", userLogs);

	// const auditLogs = [
	// 	{
	// 		timestamp: "2024-01-28 10:15:23",
	// 		user: "admin@company.com",
	// 		action: "Created",
	// 		module: "Invoice",
	// 		voucherNo: "INV-2024-015",
	// 		details: "Created new invoice for Customer A",
	// 		ipAddress: "192.168.1.45",
	// 	},
	// 	{
	// 		timestamp: "2024-01-28 10:30:12",
	// 		user: "accountant@company.com",
	// 		action: "Modified",
	// 		module: "Voucher",
	// 		voucherNo: "JV-001",
	// 		details: "Updated narration and amount",
	// 		ipAddress: "192.168.1.52",
	// 	},
	// 	{
	// 		timestamp: "2024-01-28 11:05:45",
	// 		user: "admin@company.com",
	// 		action: "Deleted",
	// 		module: "Product",
	// 		voucherNo: "P-TEMP-001",
	// 		details: "Deleted temporary product entry",
	// 		ipAddress: "192.168.1.45",
	// 	},
	// 	{
	// 		timestamp: "2024-01-28 14:20:33",
	// 		user: "manager@company.com",
	// 		action: "Approved",
	// 		module: "Purchase Order",
	// 		voucherNo: "PO-2024-008",
	// 		details: "Approved purchase order",
	// 		ipAddress: "192.168.1.60",
	// 	},
	// 	{
	// 		timestamp: "2024-01-28 15:45:18",
	// 		user: "accountant@company.com",
	// 		action: "Modified",
	// 		module: "Customer",
	// 		voucherNo: "CUST-045",
	// 		details: "Updated credit limit and payment terms",
	// 		ipAddress: "192.168.1.52",
	// 	},
	// 	{
	// 		timestamp: "2024-01-28 16:10:55",
	// 		user: "admin@company.com",
	// 		action: "Created",
	// 		module: "Payment",
	// 		voucherNo: "PV-015",
	// 		details: "Payment voucher to supplier XYZ",
	// 		ipAddress: "192.168.1.45",
	// 	},
	// 	{
	// 		timestamp: "2024-01-29 09:30:22",
	// 		user: "user@company.com",
	// 		action: "Viewed",
	// 		module: "Report",
	// 		voucherNo: "Trial Balance",
	// 		details: "Generated trial balance report",
	// 		ipAddress: "192.168.1.75",
	// 	},
	// ];

	const actionCounts = {
		created: auditLogs.filter(
			(l) => l.action.toLowerCase() === "CREATED".toLowerCase()
		).length,
		modified: auditLogs.filter(
			(l) => l.action.toLowerCase() === "UPDATED".toLowerCase()
		).length,
		deleted: auditLogs.filter(
			(l) => l.action.toLowerCase() === "DELETED".toLowerCase()
		).length,
	};
	console.log("Action Counts:", actionCounts);

	const handlePrint = () => {
		setShowPrint(true);
		setTimeout(() => {
			window.print();
			setShowPrint(false);
		}, 100);
	};

	const getActionBadge = (action: string) => {
		switch (action) {
			case "Created":
				return (
					<span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded font-semibold">
						Created
					</span>
				);
			case "Modified":
				return (
					<span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded font-semibold">
						Modified
					</span>
				);
			case "Deleted":
				return (
					<span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded font-semibold">
						Deleted
					</span>
				);
			case "Approved":
				return (
					<span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded font-semibold">
						Approved
					</span>
				);
			case "Viewed":
				return (
					<span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded font-semibold">
						Viewed
					</span>
				);
			default:
				return (
					<span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded font-semibold">
						{action}
					</span>
				);
		}
	};

	return (
		<div className="p-6 space-y-6">
			<div className="flex items-center justify-between print:hidden">
				<div className="flex items-center gap-4">
					<Button variant="ghost" size="sm" onClick={onClose}>
						<ArrowLeft className="h-4 w-4" />
					</Button>
					<div>
						<h1 className="text-2xl font-bold">Audit Trail</h1>
						<p className="text-muted-foreground">
							Complete audit log of all system changes
						</p>
					</div>
				</div>
				<div className="flex gap-2">
					<Button variant="outline" onClick={handlePrint}>
						<Printer className="h-4 w-4 mr-2" />
						Print
					</Button>
					<Button variant="outline">
						<Download className="h-4 w-4 mr-2" />
						Export
					</Button>
				</div>
			</div>

			<Card className="p-4 print:hidden">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					<div>
						<Label>From Date</Label>
						<Input
							type="date"
							value={fromDate}
							onChange={(e) => setFromDate(e.target.value)}
						/>
					</div>
					<div>
						<Label>To Date</Label>
						<Input
							type="date"
							value={toDate}
							onChange={(e) => setToDate(e.target.value)}
						/>
					</div>
					<div className="flex items-end">
						<Button className="w-full saffron-gradient">
							<Calendar className="h-4 w-4 mr-2" />
							Generate
						</Button>
					</div>
				</div>
			</Card>

			<div className="grid grid-cols-3 gap-4 print:hidden">
				<Card className="p-4 bg-green-50">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-green-700">Created</p>
							<p className="text-2xl font-bold text-green-800">
								{actionCounts.created}
							</p>
						</div>
						<Shield className="h-8 w-8 text-green-600" />
					</div>
				</Card>
				<Card className="p-4 bg-blue-50">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-blue-700">Modified</p>
							<p className="text-2xl font-bold text-blue-800">
								{actionCounts.modified}
							</p>
						</div>
						<Shield className="h-8 w-8 text-blue-600" />
					</div>
				</Card>
				<Card className="p-4 bg-red-50">
					<div className="flex items-center justify-between">
						<div>
							<p className="text-sm text-red-700">Deleted</p>
							<p className="text-2xl font-bold text-red-800">
								{actionCounts.deleted}
							</p>
						</div>
						<Shield className="h-8 w-8 text-red-600" />
					</div>
				</Card>
			</div>

			<div className={showPrint ? "print-content" : ""}>
				<Card className="p-6">
					<div className="hidden print:block text-center mb-6 border-b-2 pb-4">
						<h1 className="text-2xl font-bold">Your Company Name</h1>
						<h2 className="text-xl font-bold mt-4">AUDIT TRAIL REPORT</h2>
						<p className="text-sm">
							From {new Date(fromDate).toLocaleDateString("en-IN")} to{" "}
							{new Date(toDate).toLocaleDateString("en-IN")}
						</p>
					</div>

					<div className="overflow-x-auto">
						<table className="w-full border-collapse text-xs">
							<thead>
								<tr className="bg-purple-100 border-b-2 border-purple-300">
									<th className="text-left p-2 border">Timestamp</th>
									<th className="text-left p-2 border">User</th>
									<th className="text-center p-2 border">Action</th>
									<th className="text-left p-2 border">Module</th>
									<th className="text-left p-2 border">Voucher/ID</th>
									<th className="text-left p-2 border">Details</th>
									<th className="text-left p-2 border">IP Address</th>
								</tr>
							</thead>
							<tbody>
								{auditLogs.map((log, index) => (
									<tr key={index} className="border-b hover:bg-purple-50">
										<td className="p-2 border text-xs">{log.timestamp}</td>
										<td className="p-2 border text-xs">{log.user}</td>
										<td className="p-2 border text-center">
											{getActionBadge(log.action)}
										</td>
										<td className="p-2 border font-semibold">{log.module}</td>
										<td className="p-2 border font-mono text-xs">
											{log.voucherNo}
										</td>
										<td className="p-2 border text-xs">{log.details}</td>
										<td className="p-2 border font-mono text-xs">
											{log.ipAddress}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					<div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded">
						<p className="text-sm text-amber-800">
							<strong>Note:</strong> All audit logs are retained for 7 years as
							per compliance requirements. Logs are tamper-proof and cannot be
							modified or deleted.
						</p>
					</div>

					<div className="hidden print:block mt-8 text-right text-sm">
						<p>Generated on: {new Date().toLocaleString("en-IN")}</p>
						<div className="mt-12 border-t pt-4">
							<p className="font-semibold">Authorized Signatory</p>
						</div>
					</div>
				</Card>
			</div>

			<style>{`@media print { body * { visibility: hidden; } .print-content, .print-content * { visibility: visible; } .print-content { position: absolute; left: 0; top: 0; width: 100%; } }`}</style>
		</div>
	);
}
