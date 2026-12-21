// Decode the actual PTY byte stream with libvterm. No reconstructed prompts or sample UI.
// cc tests-screen.c -o screen -lvterm -l:libpangocairo-1.0.so.0 -l:libpango-1.0.so.0 -l:libcairo.so.2
#include <vterm.h>
#include <stdio.h>
#include <locale.h>
#include <wchar.h>
#include <stdlib.h>
extern void *cairo_image_surface_create(int,int,int),*cairo_create(void*),*pango_cairo_create_layout(void*),*pango_font_description_from_string(const char*);
extern void cairo_set_source_rgb(void*,double,double,double),cairo_move_to(void*,double,double),cairo_paint(void*),pango_layout_set_text(void*,const char*,int),pango_layout_set_font_description(void*,void*),pango_cairo_show_layout(void*,void*);
extern int cairo_surface_write_to_png(void*,const char*);
int main(int argc,char **argv){
 if(argc!=4)return 1;
 setlocale(LC_ALL,"C.UTF-8");
 int h=atoi(argv[1]),w=atoi(argv[2]);
 VTerm *v=vterm_new(h,w);vterm_set_utf8(v,1);
 VTermScreen *s=vterm_obtain_screen(v);vterm_screen_enable_altscreen(s,1);vterm_screen_reset(s,1);
 char b[8192];size_t n;
 while((n=fread(b,1,sizeof b,stdin)))vterm_input_write(v,b,n);
 vterm_screen_flush_damage(s);
 void *sf=cairo_image_surface_create(0,40+10*w,32+24*h),*cr=cairo_create(sf);
 cairo_set_source_rgb(cr,.065,.09,.118);cairo_paint(cr);cairo_set_source_rgb(cr,.91,.94,.97);
 void *layout=pango_cairo_create_layout(cr);pango_layout_set_font_description(layout,pango_font_description_from_string("DejaVu Sans Mono 12"));
 for(int r=0;r<h;r++){
  for(int c=0;c<w;c++){
   VTermScreenCell cell={0};vterm_screen_get_cell(s,(VTermPos){r,c},&cell);
   if(cell.chars[0]==(uint32_t)-1)continue;
   if(!cell.chars[0]){putchar(' ');continue;}
   int k=0;char u[128]={0};
   for(int j=0;j<VTERM_MAX_CHARS_PER_CELL&&cell.chars[j];j++){int len=wctomb(u+k,cell.chars[j]);if(len>0)k+=len;}
   fputs(u,stdout);pango_layout_set_text(layout,u,k);cairo_move_to(cr,20+c*10,16+r*24);pango_cairo_show_layout(cr,layout);
  }putchar('\n');
 }
 return cairo_surface_write_to_png(sf,argv[3]);
}
