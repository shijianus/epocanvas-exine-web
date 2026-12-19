import { earlierChannelTopics } from './community-earlier';
import { mayaConversation, channelTopics, contactTopics } from './community-conversations';
import type { ConversationKind } from '../../shared/core-ports/workbench-port';
import type { PermissionName, PrincipalProjection } from '../../shared/core-ports/organization';

/** Isolated test-service records. None of these records are imported by product features. */
export interface FixtureGrant { discover: boolean; joined: boolean; role: string; permissions: readonly PermissionName[]; }
export interface FixtureGroup { id: string; name: string; initials: string; description: string; grants: Record<string, FixtureGrant | undefined>; }
export interface FixtureSpace { id: string; groupId: string; name: string; description: string; channelIds?: readonly string[]; }
export interface FixtureChannel {
  id: string; groupId: string; spaceId: string | null; name: string; description: string;
  kind: Exclude<ConversationKind, 'sovereign'>; handle: string; grants: Record<string, FixtureGrant | undefined>;
}
export interface FixtureContact {
  id: string; name: string; initials: string; conversationId: string; handle: string; accounts: readonly string[];
}
export interface FixtureMessage { ownerId?:string; id: string; conversation: string; sender: string; text: string; at: number; sequence: number; attachment?: boolean; }
export interface CommunityFixture {
  principals: Record<string, PrincipalProjection>; groups: readonly FixtureGroup[]; spaces: readonly FixtureSpace[];
  channels: readonly FixtureChannel[]; contacts: readonly FixtureContact[]; messages: readonly FixtureMessage[];
  /** Local last-opened sequence from test account history; unread derives from actual admitted fixture events. */
  lastRead: Record<string, Record<string, number | undefined>>;
}
const groupAdmin: FixtureGrant = { discover: true, joined: true, role: 'Group administrator', permissions: ['metadata','read','viewMembers','manageMembers','managePolicy'] };
const groupMember: FixtureGrant = { discover: true, joined: true, role: 'Group member', permissions: ['metadata','read','viewMembers'] };
const member: FixtureGrant = { discover: true, joined: true, role: 'Channel member', permissions: ['metadata','read','send','viewMembers'] };
const moderator: FixtureGrant = { discover: true, joined: true, role: 'Channel moderator', permissions: ['metadata','read','send','viewMembers','manageMembers'] };
const reader: FixtureGrant = { discover: true, joined: true, role: 'Read-only member', permissions: ['metadata','read'] };
const directory: FixtureGrant = { discover: true, joined: false, role: 'Not a Channel member', permissions: ['metadata'] };
const channelAdmin: FixtureGrant = { discover: true, joined: true, role: 'Channel administrator', permissions: ['metadata','read','send','viewMembers','manageMembers','managePolicy'] };
const handles = (number: number) => number.toString(16).padStart(64, '0');
const people = [
  ['maya','Maya Chen','MC'], ['noah','Noah Park','NP'], ['iris','Iris Wu','IW'], ['eli','Eli Tan','ET'],
  ['zoe','Zoe Lin','ZL'], ['leo','Leo Wang','LW'], ['nina','Nina Huang','NH'], ['daniel','Daniel Lee','DL'],
  ['ava','Ava Chang','AC'], ['mia','Mia Tsai','MT'], ['oliver','Oliver Su','OS'], ['grace','Grace Yu','GY'],
] as const;
export function createCommunityFixture(): CommunityFixture {
  const principals: CommunityFixture['principals'] = {
    alex: { accountId: 'alex', displayName: 'Alex Lin', initials: 'AL', deviceId: 'demo-win', deviceName: 'Alex’s test workstation' },
    maya: { accountId: 'maya', displayName: 'Maya Chen', initials: 'MC', deviceId: 'demo-maya', deviceName: 'Maya’s test workstation' },
    sam: { accountId: 'sam', displayName: 'Sam Rivera', initials: 'SR', deviceId: 'demo-sam', deviceName: 'Sam’s test notebook' },
  };
  const groups: FixtureGroup[] = [
    { id:'harbor',name:'Harbor Collective',initials:'HC',description:'A neighborhood studio for people making useful things together.',grants:{alex:groupAdmin,maya:groupMember,sam:groupMember} },
    { id:'weekend',name:'Weekend People',initials:'WP',description:'Walks, good food and small adventures with friends.',grants:{alex:groupMember,maya:groupAdmin,sam:groupMember} },
    { id:'cedar',name:'Cedar House',initials:'CH',description:'Our shared home, garden and monthly gatherings.',grants:{alex:groupMember,maya:groupMember} },
    { id:'fieldnotes',name:'Field Notes',initials:'FN',description:'A reading circle and a place to exchange observations.',grants:{alex:groupMember,maya:groupMember} },
    { id:'confidential-group',name:'Unlisted Research Circle',initials:'UR',description:'A separate private membership.',grants:{maya:groupAdmin} },
  ];
  const spaces: FixtureSpace[] = [
    {id:'harbor-everyday',groupId:'harbor',name:'Everyday',description:'Studio conversations and practical updates.'},
    {id:'harbor-projects',groupId:'harbor',name:'Projects',description:'Small teams, independent Channel memberships.'},
    {id:'harbor-operations',groupId:'harbor',name:'Operations',description:'Studio schedules and shared arrangements.',channelIds:['harbor-budget','harbor-schedule','harbor-studio','harbor-board']},
    {id:'weekend-plans',groupId:'weekend',name:'Plans',description:'Find something to look forward to.'},
    {id:'weekend-interests',groupId:'weekend',name:'Interests',description:'Shared interests without extra organization.'},
    {id:'cedar-home',groupId:'cedar',name:'At home',description:'Practical household conversations.'},
    {id:'cedar-community',groupId:'cedar',name:'Community',description:'Neighbors and shared events.'},
    {id:'fieldnotes-reading',groupId:'fieldnotes',name:'Reading room',description:'Books, essays and conversations.'},
    {id:'fieldnotes-making',groupId:'fieldnotes',name:'Making',description:'Pictures, writing and experiments.'},
    {id:'secret-space',groupId:'confidential-group',name:'Unlisted planning',description:'Not authorized for the other test accounts.'},
  ];
  const channelSpecs: Array<[string,string,string|null,string,FixtureChannel['kind']]> = [
    ['harbor-lounge','harbor','harbor-everyday','studio-lounge','group-e2ee'],
    ['harbor-announcements','harbor','harbor-everyday','announcements','group-e2ee'],
    ['harbor-introductions','harbor','harbor-everyday','introductions','semi-public'],
    ['harbor-lunch','harbor','harbor-everyday','lunch-table','group-e2ee'],
    ['harbor-links','harbor','harbor-everyday','good-finds','group-e2ee'],
    ['harbor-studio','harbor','harbor-projects','summer-exhibition','group-e2ee'],
    ['harbor-website','harbor','harbor-projects','website-refresh','group-e2ee'],
    ['harbor-print','harbor','harbor-projects','print-workshop','group-e2ee'],
    ['harbor-garden','harbor','harbor-projects','rooftop-garden','group-e2ee'],
    ['harbor-workshop','harbor','harbor-projects','open-workshop','semi-public'],
    ['harbor-budget','harbor','harbor-operations','budget-notes','group-e2ee'],
    ['harbor-schedule','harbor','harbor-operations','studio-schedule','group-e2ee'],
    ['harbor-open-call','harbor',null,'open-call','semi-public'],
    ['harbor-board','harbor','harbor-operations','PRIVATE-BOARD-METADATA','group-e2ee'],
    ['weekend-saturday','weekend','weekend-plans','saturday-walk','group-e2ee'],
    ['weekend-dinner','weekend','weekend-plans','dinner-plans','group-e2ee'],
    ['weekend-travel','weekend','weekend-plans','autumn-trip','group-e2ee'],
    ['weekend-rides','weekend','weekend-plans','morning-rides','group-e2ee'],
    ['weekend-coffee','weekend','weekend-interests','coffee-corner','group-e2ee'],
    ['weekend-photos','weekend','weekend-interests','photo-walks','group-e2ee'],
    ['weekend-cooking','weekend','weekend-interests','home-cooking','group-e2ee'],
    ['weekend-listening','weekend','weekend-interests','listening-room','group-e2ee'],
    ['cedar-updates','cedar','cedar-home','house-updates','group-e2ee'],
    ['cedar-repairs','cedar','cedar-home','repairs','group-e2ee'],
    ['cedar-deliveries','cedar','cedar-home','deliveries','group-e2ee'],
    ['cedar-garden','cedar','cedar-home','garden','group-e2ee'],
    ['cedar-swap','cedar','cedar-community','book-swap','semi-public'],
    ['cedar-market','cedar','cedar-community','sunday-market','semi-public'],
    ['cedar-supper','cedar','cedar-community','shared-supper','group-e2ee'],
    ['fieldnotes-current','fieldnotes','fieldnotes-reading','this-month','group-e2ee'],
    ['fieldnotes-essays','fieldnotes','fieldnotes-reading','short-reads','group-e2ee'],
    ['fieldnotes-recommendations','fieldnotes','fieldnotes-reading','recommendations','group-e2ee'],
    ['fieldnotes-writing','fieldnotes','fieldnotes-making','writing-desk','group-e2ee'],
    ['fieldnotes-photography','fieldnotes','fieldnotes-making','photography','group-e2ee'],
    ['fieldnotes-sketchbook','fieldnotes','fieldnotes-making','sketchbook','group-e2ee'],
    ['independent-garden','cedar','cedar-home','herb-table','group-e2ee'],
    ['unlisted-research','confidential-group','secret-space','PRIVATE-RESEARCH-METADATA','group-e2ee'],
  ];
  const channels: FixtureChannel[] = channelSpecs.map(([id,groupId,spaceId,name,kind],index)=>({
    id,groupId,spaceId,name,kind,handle:handles(4096+index),description:(channelTopics[id]??channelTopics['cedar-garden'])!.description,
    // These are explicit Channel grants, not derived from Group roles. Tests change them independently.
    grants:{ alex: id==='harbor-board'||id==='unlisted-research'||id==='independent-garden'?undefined:id==='harbor-website'?channelAdmin:id==='harbor-open-call'?directory:id==='harbor-announcements'||id==='harbor-budget'?reader:member,
      maya: id==='independent-garden'?undefined:id==='harbor-board'||id==='unlisted-research'?channelAdmin:id==='harbor-studio'?moderator:member,
      sam: ['harbor-lounge','weekend-saturday','independent-garden'].includes(id)?member:id==='harbor-announcements'?reader:id==='harbor-open-call'?directory:undefined },
  }));
  const contacts: FixtureContact[] = people.map(([id,name,initials],index)=>({id,name,initials,conversationId:`dm-${id}`,handle:handles(8192+index),accounts:index<5?['alex','maya','sam']:['alex','maya']}));
  const messages: FixtureMessage[]=[];
  const lastRead: CommunityFixture['lastRead']={alex:{},maya:{},sam:{}};
  const base=Date.UTC(2026,11,12,7,0);
  // Private history is account-local: a different principal never inherits a prior 1:1 transcript.
  for(const [ownerIndex,ownerId] of Object.keys(principals).entries())for(const [index,contact] of contacts.entries()){
    if(!contact.accounts.includes(ownerId)||contact.id===ownerId)continue;
    const lines=contact.id==='maya'?mayaConversation:(contactTopics[contact.id]??contactTopics.noah)!;
    const history=lines;
    history.forEach((text,indexInHistory)=>messages.push({id:`dm-event-${ownerId}-${index}-${indexInHistory+1}`,ownerId,conversation:contact.conversationId,sender:indexInHistory%2===0?contact.id:ownerId,text,at:base+index*180000+indexInHistory*150000+ownerIndex*1000,sequence:indexInHistory+1,...(indexInHistory===25?{attachment:true}:{})}));
    lastRead[ownerId]![contact.conversationId]=Math.max(0,history.length-(index%5===0?3:0));
  }
  for(const [index,channel] of channels.entries()){
    // Fixture publication uses explicit Channel write grants; Group roles never enter this decision.
    const contact=contacts[index%contacts.length]!;
    if(!channel.grants[contact.id])channel.grants[contact.id]={...member};
    const writers=Object.entries(channel.grants).filter(([,grant])=>grant?.joined&&grant.permissions.includes('send')).map(([id])=>id);
    if(!writers.length)throw Error('A seed Channel must have an explicitly authorized writer.');
    const topic=channelTopics[channel.id]??channelTopics['cedar-garden']!;
    const lines=topic.lines;
    const earlier=earlierChannelTopics[channel.id]??earlierChannelTopics['cedar-garden']!;
    earlier.forEach((text,i)=>{const sender=writers[i%writers.length]!;if(!channel.grants[sender]?.permissions.includes('send'))throw Error('Historical seed event has no Channel write grant.');messages.push({id:`channel-history-${index}-${i+1}`,conversation:channel.id,sender,text,at:base-86400000+index*240000+i*150000,sequence:i+1});});
    lines.forEach((text,i)=>{const sender=writers[i%writers.length]!;if(!channel.grants[sender]?.permissions.includes('send'))throw Error('Seed event has no independent Channel write grant.');messages.push({id:`channel-event-${index}-${i+1}`,conversation:channel.id,sender,text,at:base+index*240000+i*150000,sequence:earlier.length+i+1,...(i===8?{attachment:true}:{})});});
    for(const principal of Object.keys(lastRead))lastRead[principal]![channel.id]=Math.max(0,earlier.length+lines.length-(index%5===0?3:0));
  }
  return {principals,groups,spaces,channels,contacts,messages,lastRead};
}
