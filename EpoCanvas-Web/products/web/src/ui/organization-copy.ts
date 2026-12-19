import type { Locale } from '../../../../shared/core-ports/ui-owner';
/** Presentation only. Allowed/denied and resource scope always remain Owner facts. */
const roleZh:Readonly<Record<string,string>>={
 'Group administrator':'群組管理員','Group member':'群組成員','Channel member':'頻道成員',
 'Channel moderator':'頻道版主','Read-only member':'唯讀成員','Not a Channel member':'非頻道成員','Channel administrator':'頻道管理員',
};
const reasonZh:Readonly<Record<string,string>>={
 'Explicit permission from this object’s synthetic authority.':'此項目的合成權限來源已明確授權。',
 'Groups organize independent Channels and have no message timeline.':'群組組織獨立頻道，本身沒有訊息時間線。',
 'Separate membership in this Channel is required.':'需要此頻道獨立授予的成員資格。',
 'Your Channel membership does not grant sending.':'你的頻道成員資格不包含傳送權限。',
 'Your Group role does not grant this operation.':'你的群組角色不包含此操作權限。',
 'Your Channel role does not grant this operation.':'你的頻道角色不包含此操作權限。',
 'An existing Sovereign room is explicitly authorized by the synthetic account Owner.':'合成帳號 Owner 已明確授權此既有主權對話。',
};
export function roleCopy(role:string,locale:Locale):string{return locale==='zh-Hant'?(roleZh[role]??role):role;}
export function permissionReason(reason:string,locale:Locale):string{return locale==='zh-Hant'?(reasonZh[reason]??reason):reason;}
