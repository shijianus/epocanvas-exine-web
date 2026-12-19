// Hand-authored glyphs. Input never comes from message or server data.
import fs from 'node:fs';
const paths={
 'hide-scope':'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm10 0v16M8 9l3 3-3 3',
 'open-scope':'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm10 0v16M10 9l-3 3 3 3',
 'build-sheet':'M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10ZM13 3v7h7M8 12h2m-2 4h7',
 'transport-link':'M8 5H4v14h4m8-14h4v14h-4M8 12h8m-3-3 3 3-3 3',
 'device-history':'M12 4H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h9M8 21h6m-3-3v3M14 6a5 5 0 1 1-1 6m0-8v4h4',

 'private-pair':'M9 3H6a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h1v3l5-3h6a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3h-3M8 9h8m-8 4h5',
 'write':'M11 4H6a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-5M17 3a2.83 2.83 0 0 1 4 4l-9 9-5 1 1-5ZM15 5l4 4',
 'access-scope':'M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M7.5 12l3 3 6-6',
 'scope-channel':'M9 3 7 21M17 3l-2 18M4 9h17M3 15h17',
 'reference':'M10 6H6a4 4 0 0 0 0 8h3m5-4h4a4 4 0 0 1 0 8h-4M8 10l8 4',
 'pin':'M15 3l6 6-4 1-4 5v4l-8-8h4l5-4ZM9 15l-6 6',
 'silent':'M4 4l16 16M6 7c-1 2-1 3-1 6l-2 4h13m3-3c-1-3 1-10-7-10h-1M10 20a3 3 0 0 0 4 0',
 'session':'M4 5h16v12H4zM8 21h8m-4-4v4M8 9h3m-3 4h6',
 'typing':'M3 5h18v14H3zM7 10h.5M12 10h.5M17 10h.5M8 14h8',
 'appearance':'M12 3a9 9 0 1 0 0 18h1q3 0 2-3t3-4q3 0 3-3a9 9 0 0 0-9-8ZM7 11h.6M10 7h.6M15 8h.6',
 'personal':'M7 21v-3a5 5 0 0 1 10 0v3M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 'security-center':'M12 3 4 6v5c0 5 4 8 8 10 4-2 8-5 8-10V6ZM12 10v4',
 'read-scale':'M4 19 10 4l6 15M6 14h8M18 9h4m-2-2v4M18 16h4',
 'no-results':'M4 16V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3m-16 6v4l5-4h2M8 9h4m7 9 3 3M20 15a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
 'harbor':'M12 3v13M9 6h6M5 12c0 5 3 7 7 9 4-2 7-4 7-9M3 14l2-2 2 2m10 0 2-2 2 2',
 'weekend':'M2 18l7-12 5 8 3-5 5 9ZM17 4h1',
 'cedar':'M12 2l-7 11h3l-4 5h16l-4-5h3ZM12 18v4',
 'fieldnotes':'M6 3h13v18H6ZM3 7h5m-5 5h5m-5 5h5M12 8h4m-4 4h2',
 'drawer':'M3 4h18v16H3ZM14 5v14M17 9h1m-1 4h1',
 'send-record':'M4 5h9M4 10h6M4 15h4M13 16l3 3 5-7',
 'archive-tray':'M3 5h18v5H3ZM5 10v10h14V10m-9 4h4',
 'save-draft':'M5 3h14v18l-7-4-7 4ZM9 8h6m-6 4h4',
 'group-members':'M2 20v-2a6 6 0 0 1 12 0v2M12 7a4 4 0 1 0-8 0 4 4 0 0 0 8 0m4-3a3 3 0 0 1 0 6m1 3a6 6 0 0 1 5 6'
};
for(const [id,d] of Object.entries(paths))fs.writeFileSync('public/assets/folio/'+id+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g id="icon" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></g></svg>\n')
