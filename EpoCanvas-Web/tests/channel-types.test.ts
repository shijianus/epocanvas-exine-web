import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { isolated } from '../products/web/rebuild/isolated';
import { channelKind } from '../products/web/rebuild/channel-model';
import type { ExineClient, Request } from '../products/web/rebuild/port';

const clients: ExineClient[]=[];
let seq=0;
const as=(actor='alex')=>{const c=isolated(actor,'normal');clients.push(c);return c;};
const view=(c:ExineClient,id:string)=>c.snapshot().list.find(x=>x.id===id)!;
const write=(c:ExineClient,type:string,data:unknown,resource:string,op=`channel-test-${++seq}`)=>{
  window.dispatchEvent(Object.assign(new Event('storage'),{key:null}));
  const {me:actor,device}=c.snapshot();
  const version=view(c,resource)?.version;
  return c.submit({type,data,resource,actor,device,op,version} as Request);
};
const act=(c:ExineClient,resource:string,data:unknown)=>write(c,'channelAction',data,resource);
beforeEach(()=>{
  const store=new Map<string,string>();
  vi.stubGlobal('localStorage',{getItem:(key:string)=>store.get(key)||null,setItem:(key:string,value:string)=>store.set(key,value),removeItem:(key:string)=>store.delete(key)});
  vi.stubGlobal('window',new EventTarget());
});
afterEach(()=>{for(const c of clients.splice(0)) c.dispose();vi.unstubAllGlobals();});

describe('five channel semantic surfaces',()=>{
  it('preserves legacy media identities as forums and exposes all five canonical types',()=>{
    const c=as();
    expect(new Set(c.snapshot().list.filter(x=>x.kind==='channel').map(channelKind))).toEqual(new Set(['text','voice','forum','notice','event']));
    expect(view(c,'photos').layout).toBe('forum');
    expect(view(c,'photos').channelView!.posts.some(p=>p.media?.url)).toBe(true);
    expect(view(c,'show').messages.length).toBeGreaterThan(0);
    expect(c.snapshot().list.some(x=>x.discussionOf)).toBe(false);
    for(const x of c.snapshot().list) expect(x.channel).toBeUndefined();
  });

  it('discloses minimal shared-member identities while respecting photo privacy and revoked access',async()=>{
    const alex=as(),maya=as('maya'),grace=as('grace');
    const card=view(maya,'photos').memberCards!.find(member=>member.id==='grace')!;
    expect(card).toMatchObject({id:'grace',name:'Grace Yu',kind:'chat'});
    expect(Object.keys(card).sort()).toEqual(['icon','id','kind','name','photo']);
    expect(view(maya,'grace')).toBeUndefined();
    await write(grace,'prefer',{diff:{ProfilePhoto:'nobody'}},'photos');
    const hidden=view(as('maya'),'photos').memberCards!.find(member=>member.id==='grace')!;
    expect(hidden.name).toBe('Grace Yu');
    expect(hidden.photo).toBeUndefined();
    expect(hidden.icon).toBeUndefined();
    await write(alex,'policy',{diff:{'grace:VIEW_CHANNEL':false}},'photos');
    expect(view(as('maya'),'photos').memberCards!.some(member=>member.id==='grace')).toBe(false);
  });

  it('stores a Gesture, SubGesture and short text Boost distinctly across reloads',async()=>{
    const alex=as();
    await act(alex,'photos',{action:'post.create',title:'Exposure question',body:'How would you expose this sunset?',tags:['photography','question']});
    const maya=as('maya'),post=view(maya,'photos').channelView!.posts.find(p=>p.title==='Exposure question')!;
    expect(post).toBeDefined();
    await act(maya,'photos',{action:'post.reply',id:post.id,text:'I would expose for the sky.',kind:'subgesture'});
    const grace=as('grace'),reply=view(grace,'photos').channelView!.posts.find(p=>p.id===post.id)!.replies[0];
    await act(grace,'photos',{action:'post.reply',id:post.id,text:'Agreed!',kind:'boost',parent:reply.id});
    await expect(act(grace,'photos',{action:'post.reply',id:post.id,text:'x'.repeat(161),kind:'boost'})).rejects.toThrow('invalid');
    const reopened=view(as(),'photos').channelView!.posts.find(p=>p.id===post.id)!;
    expect(reopened.replies.map(p=>[p.kind,p.text,p.parent])).toEqual([['subgesture','I would expose for the sky.',undefined],['boost','Agreed!',reply.id]]);
    await act(alex,'photos',{action:'post.close',id:post.id,closed:true});
    await expect(act(maya,'photos',{action:'post.reply',id:post.id,text:'Late reply',kind:'subgesture'})).rejects.toThrow('expired');
    await act(alex,'photos',{action:'post.close',id:post.id,closed:false});
    await act(maya,'photos',{action:'post.reply',id:post.id,text:'Now reopened',kind:'subgesture'});
  });

  it('rechecks forum authorization at write time and does not infer a Group manager grant',async()=>{
    const alex=as();
    await write(alex,'policy',{diff:{'maya:send_messages':false}},'photos');
    await expect(act(as('maya'),'photos',{action:'post.create',title:'Denied',body:'Should not publish',tags:[]})).rejects.toThrow('denied');
    await expect(act(as('grace'),'photos',{action:'notice.link',hidden:true,enabled:true})).rejects.toThrow('denied');
    await write(alex,'policy',{diff:{'maya:VIEW_CHANNEL':false}},'photos');
    expect(view(as('maya'),'photos')).toBeUndefined();
  });

  it('exclusive room claims reject a competing claimant and uninvited guests',async()=>{
    const alex=as(),maya=as('maya');
    const results=await Promise.allSettled([
      act(alex,'meet',{action:'room.claim',slot:1,title:'Planning',mode:'voice'}),
      act(maya,'meet',{action:'room.claim',slot:1,title:'Competing claim',mode:'voice'}),
    ]);
    expect(results.filter(x=>x.status==='fulfilled')).toHaveLength(1);
    expect(results.filter(x=>x.status==='rejected')).toHaveLength(1);
    const active=view(as(),'meet').channelView!.rooms[0];
    const guest=as(active.owner==='alex'?'maya':'alex');
    await expect(act(guest,'meet',{action:'room.join',id:active.id})).rejects.toThrow('denied');
    expect(view(guest,'meet').channelView!.rooms[0].messages).toEqual([]);
  });

  it('resets a reused room and retains prior text only for actual session participants',async()=>{
    const alex=as();
    await act(alex,'meet',{action:'room.claim',slot:2,title:'Private planning',mode:'video'});
    const session=view(alex,'meet').channelView!.rooms[0];
    await act(alex,'meet',{action:'room.send',id:session.id,text:'Participant-only text'});
    await act(alex,'meet',{action:'room.invite',id:session.id,member:'maya'});
    const maya=as('maya');
    await act(maya,'meet',{action:'room.join',id:session.id});
    await act(maya,'meet',{action:'room.send',id:session.id,text:'I joined this session'});
    const noah=as('noah');
    expect(view(noah,'meet').channelView!.rooms[0].messages).toEqual([]);
    await act(alex,'meet',{action:'room.end',id:session.id});
    expect(view(as('maya'),'meet').channelView!.ownHistory[0].messages.map(m=>m.text)).toEqual(['Participant-only text','I joined this session']);
    expect(view(as('noah'),'meet').channelView!.ownHistory).toEqual([]);
    await act(noah,'meet',{action:'room.claim',slot:2,title:'A clean room',mode:'voice'});
    const next=view(noah,'meet').channelView!.rooms[0];
    expect(next.id).not.toBe(session.id);
    expect(next.messages).toEqual([]);
    const former=view(as('maya'),'meet');
    expect(former.channelView!.rooms[0].messages).toEqual([]);
    expect(former.messages).toEqual([]);
    await expect(act(maya,'meet',{action:'room.send',id:session.id,text:'Stale write'})).rejects.toThrow('expired');
  });

  it('rejects channel text calls and session calls from nonparticipants or retired members',async()=>{
    const alex=as();
    await expect(write(alex,'call',{action:'join'},'general')).rejects.toThrow('denied');
    await act(alex,'meet',{action:'room.claim',slot:1,title:'Call session',mode:'voice'});
    const session=view(alex,'meet').channelView!.rooms[0];
    await expect(write(as('maya'),'call',{action:'join',session:session.id},'meet')).rejects.toThrow('denied');
    await expect(write(alex,'call',{action:'join',session:session.id},'meet')).resolves.toBe('meet');
    await act(alex,'meet',{action:'room.invite',id:session.id,member:'maya'});
    const maya=as('maya');await act(maya,'meet',{action:'room.join',id:session.id});
    await write(alex,'policy',{diff:{'maya:CONNECT':false}},'meet');
    await expect(write(maya,'call',{action:'join',session:session.id},'meet')).rejects.toThrow('denied');
    await expect(act(maya,'meet',{action:'room.send',id:session.id,text:'Revoked'})).rejects.toThrow('denied');
    await write(alex,'policy',{diff:{'maya:CONNECT':true}},'meet');
    expect(view(as('maya'),'meet').channelView!.rooms[0].current).not.toContain('maya');
  });

  it('requires explicit announcement publishing authority even after a broad send grant',async()=>{
    const alex=as();
    await write(alex,'policy',{diff:{'default:send_messages':true}},'announce');
    await expect(write(as('maya'),'send',{text:'Not an administrator'},'announce')).rejects.toThrow('denied');
    await write(as('grace'),'send',{text:'Editor announcement'},'announce');
    expect(view(as('maya'),'announce').messages.some(m=>m.text==='Editor announcement')).toBe(true);
    await write(alex,'policy',{diff:{'editor:PUBLISH_ANNOUNCEMENTS':false}},'announce');
    await expect(write(as('grace'),'send',{text:'Old grant'},'announce')).rejects.toThrow('denied');
    await write(alex,'send',{text:'Owner announcement'},'announce');
  });

  it('hidden linked comments work without disclosing unrelated private room history',async()=>{
    const alex=as();
    await write(alex,'member',{id:'maya',action:'kick'},'walk');
    await write(alex,'send',{text:'Secret unrelated room history'},'walk');
    await act(alex,'announce',{action:'notice.link',target:'walk',hidden:true,enabled:true});
    await write(alex,'send',{text:'Public scoped update'},'announce');
    const maya=as('maya'),announcement=view(maya,'announce');
    expect(view(maya,'walk')).toBeUndefined();
    expect(announcement.channelView!.discussionTarget).toBeUndefined();
    const post=announcement.messages.find(m=>m.text==='Public scoped update')!;
    await act(maya,'announce',{action:'notice.comment',id:post.id,text:'A scoped public comment'});
    const reloaded=view(as('maya'),'announce');
    expect(reloaded.channelView!.comments.map(m=>m.text)).toEqual(['A scoped public comment']);
    expect(JSON.stringify(reloaded)).not.toContain('Secret unrelated room history');
    expect(view(as(),'walk').messages.some(m=>m.announcement?.post===post.id)).toBe(true);
    await write(alex,'policy',{diff:{'maya:COMMENT_ANNOUNCEMENTS':false}},'announce');
    await expect(act(maya,'announce',{action:'notice.comment',id:post.id,text:'Revoked comment'})).rejects.toThrow('denied');
    await write(alex,'recall',{id:post.id},'announce');
    expect(view(as(),'walk').messages.some(m=>m.announcement?.post===post.id)).toBe(false);
  });

  it('event RSVP, cancellation and immediate mode create a genuinely usable text session',async()=>{
    const alex=as(),maya=as('maya');
    const scheduled=view(alex,'events').channelView!.events[0];
    await act(maya,'events',{action:'event.rsvp',id:scheduled.id});
    expect(view(as('maya'),'events').channelView!.events[0].attendees).not.toContain('maya');
    await act(maya,'events',{action:'event.rsvp',id:scheduled.id});
    expect(view(as('maya'),'events').channelView!.events[0].attendees).toContain('maya');
    await expect(act(maya,'events',{action:'event.cancel',id:scheduled.id})).rejects.toThrow('denied');
    await act(alex,'events',{action:'event.create',title:'Start now',description:'Live text session',startsAt:Date.now(),duration:30,mode:'text'});
    const ev=view(alex,'events').channelView!.events.find(ev=>ev.title==='Start now')!;
    expect(ev.status).toBe('live');
    await write(alex,'policy',{diff:{'maya:CONNECT':false}},'events');
    await act(alex,'events',{action:'room.invite',id:ev.room,member:'maya'});
    await act(maya,'events',{action:'room.join',id:ev.room});
    await act(maya,'events',{action:'room.send',id:ev.room,text:'An actual participant message'});
    expect(view(as('maya'),'events').channelView!.rooms.find(r=>r.id===ev.room)!.messages[0].text).toBe('An actual participant message');
    await act(alex,'events',{action:'event.end',id:ev.id});
    expect(view(as('maya'),'events').channelView!.ownHistory.find(r=>r.id===ev.room)!.messages).toHaveLength(1);
    await expect(act(maya,'events',{action:'room.join',id:ev.room})).rejects.toThrow('expired');
    await act(alex,'events',{action:'event.cancel',id:scheduled.id});
    expect(view(as(),'events').channelView!.events.find(ev=>ev.id===scheduled.id)!.status).toBe('cancelled');
  });
  it('shares watch playback only between admitted participants and rechecks playback rights',async()=>{
    const alex=as();
    await act(alex,'events',{action:'event.create',title:'Watch together',description:'Provided silent clip',startsAt:Date.now(),duration:15,mode:'watch'});
    const event=view(alex,'events').channelView!.events.find(ev=>ev.title==='Watch together')!;
    await act(alex,'events',{action:'room.join',id:event.room});
    await act(alex,'events',{action:'room.playback',id:event.room,position:1.25,playing:true});
    const maya=as('maya');
    await expect(act(maya,'events',{action:'room.playback',id:event.room,position:2,playing:false})).rejects.toThrow('denied');
    await act(maya,'events',{action:'room.join',id:event.room});
    expect(view(maya,'events').channelView!.rooms.find(r=>r.id===event.room)!.playback).toMatchObject({position:1.25,playing:true,by:'alex'});
    await act(maya,'events',{action:'room.playback',id:event.room,position:2,playing:false});
    expect(view(as(),'events').channelView!.rooms.find(r=>r.id===event.room)!.playback).toMatchObject({position:2,playing:false,by:'maya'});
    await write(alex,'policy',{diff:{'maya:STREAM':false}},'events');
    await expect(act(maya,'events',{action:'room.playback',id:event.room,position:3,playing:true})).rejects.toThrow('denied');
    await act(alex,'events',{action:'event.end',id:event.id});
    await expect(act(alex,'events',{action:'room.playback',id:event.room,position:0,playing:true})).rejects.toThrow('expired');
  });

});
