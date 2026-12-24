// Blech-Simulation (Position Based Dynamics mit bleibender Verformung): Bildschirm-Blech + Bodenblech werden zum Klotz gepresst
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef float f;typedef struct{f x,y,z;}V;
#define MAXN 16000
#define MAXC 200000
V p[MAXN],q[MAXN],r0[MAXN];int lay[MAXN];int n=0;
typedef struct{int a,b;f rest,r0,k;int type;}C;C c[MAXC];int nc=0;
int tri[60000][3],nt=0;f uv[MAXN][2];
static unsigned rs=12345;f rnd(){rs=rs*1664525u+1013904223u;return (rs>>8)/16777216.f;}
f h2(int i,int j){f s=sinf(i*127.1f+j*311.7f)*43758.5453f;return s-floorf(s);}
f noi(f x,f y){int i=floorf(x),j=floorf(y);f u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return (h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v;}
f ss(f a,f b,f t){t=(t-a)/(b-a);t=t<0?0:t>1?1:t;return t*t*(3-2*t);}
void addc(int a,int b,f k,int ty){f dx=p[a].x-p[b].x,dy=p[a].y-p[b].y,dz=p[a].z-p[b].z;f d=sqrtf(dx*dx+dy*dy+dz*dz);c[nc++]=(C){a,b,d,d,k,ty};}
const f W=1180,H=820,S=254;
void panel(int i0,int i1,int j0,int j1,f g,f z,int L){int b=n,w=i1-i0+1,h=j1-j0+1;
 for(int j=0;j<h;j++)for(int i=0;i<w;i++){f x=(i0+i)*g-W/2,y=H/2-(j0+j)*g;if(x>W/2)x=W/2;if(y<-H/2)y=-H/2;f nz=(noi(x*.012f+L*9+20,y*.012f+40)-.5f)*16+(noi(x*.04f+3,y*.04f+L*7+50)-.5f)*12;
  p[n]=(V){x,y,z+nz};r0[n]=(V){x,y,z};uv[n][0]=x/W+.5f;uv[n][1]=y/H+.5f;lay[n]=L;n++;}
 #define I(i,j) (b+(j)*w+(i))
 for(int j=0;j<h;j++)for(int i=0;i<w;i++){if(i+1<w)addc(I(i,j),I(i+1,j),1,0);if(j+1<h)addc(I(i,j),I(i,j+1),1,0);if(i+1<w&&j+1<h){addc(I(i,j),I(i+1,j+1),.6f,0);addc(I(i+1,j),I(i,j+1),.6f,0);}
  if(i+2<w)addc(I(i,j),I(i+2,j),.17f,1);if(j+2<h)addc(I(i,j),I(i,j+2),.17f,1);if(i+3<w)addc(I(i,j),I(i+3,j),.05f,1);if(j+3<h)addc(I(i,j),I(i,j+3),.05f,1);
  if(i+1<w&&j+1<h){int A=I(i,j),B=I(i+1,j),Q=I(i+1,j+1),D=I(i,j+1);if((i+j)&1){int t[2][3]={{A,D,B},{B,D,Q}};memcpy(tri[nt],t,sizeof t);}else{int t[2][3]={{A,D,Q},{A,Q,B}};memcpy(tri[nt],t,sizeof t);}nt+=2;}}}
#define HS 131071
int head[HS],nxt[MAXN];
static inline int hk(int a,int b,int d){return ((unsigned)(a*73856093)^(unsigned)(b*19349663)^(unsigned)(d*83492791))%HS;}
int main(int ac,char**av){int STEPS=ac>1?atoi(av[1]):5000,FR=ac>2?atoi(av[2]):84;const f g=12,g2=16;
 int nx=ceilf(W/g),ny=ceilf(H/g);
 int B[7][4]={{0,60,0,18},{60,nx,0,18},{0,40,18,27},{40,nx,18,27},{0,22,27,ny},{22,64,27,ny},{64,nx,27,ny}};
 for(int k=0;k<7;k++)panel(B[k][0],B[k][1],B[k][2],B[k][3],g,0,0);int n1=n,t1=nt;
 for(int a=0;a<n1;a++)for(int b=a+1;b<n1;b++)if(fabsf(r0[a].x-r0[b].x)<.1f&&fabsf(r0[a].y-r0[b].y)<.1f){f z=p[a].z;p[b].z=z;addc(a,b,1,2);}
 panel(0,ceilf(W/g2),0,ceilf(H/g2),g2,-20,1);
 memcpy(q,p,sizeof p);fprintf(stderr,"n=%d (%d) tris=%d cons=%d\n",n,n1,nt,nc);
 FILE*o=fopen("crush.raw","wb");int hd[6]={n,n1,nt,t1,FR,0};fwrite(hd,4,6,o);fwrite(uv,8,n,o);fwrite(tri,12,nt,o);f*wl=malloc(FR*3*sizeof(f));f*buf=malloc(FR*n*3*sizeof(f));
 const f D=11,D2=D*D;int fi=0;
 for(int s=0;s<=STEPS;s++){f u=(f)s/STEPS;
  f jx=W/2+2-(W/2+2-S/2)*(.45f*((u-.02f)/.51f<0?0:(u-.02f)/.51f>1?1:(u-.02f)/.51f)+.55f*ss(.02f,.53f,u));
  f v=(u-.53f)/.33f;v=v<0?0:v>1?1:v;f jy=H/2+2-(H/2+2-S/2)*(.45f*v+.55f*ss(.53f,.86f,u));
  f jz=S*.66f-(S*.16f)*ss(.84f,.98f,u);
  if(s==(int)((long)fi*STEPS/(FR-1))&&fi<FR){wl[fi*3]=jx;wl[fi*3+1]=jy;wl[fi*3+2]=jz;memcpy(buf+fi*n*3,p,n*12);fi++;}
  if(s==STEPS)break;
  for(int i=0;i<n;i++){V o_=p[i];f k=.90f;p[i].x+=(p[i].x-q[i].x)*k;p[i].y+=(p[i].y-q[i].y)*k;p[i].z+=(p[i].z-q[i].z)*k;q[i]=o_;
   f mx=2.2f;f dx=p[i].x-o_.x,dy=p[i].y-o_.y,dz=p[i].z-o_.z,l=sqrtf(dx*dx+dy*dy+dz*dz);if(l>mx){l=mx/l;p[i].x=o_.x+dx*l;p[i].y=o_.y+dy*l;p[i].z=o_.z+dz*l;}}
  if(s%2==0||1){memset(head,-1,sizeof head);for(int i=0;i<n;i++){int k=hk(floorf(p[i].x/D),floorf(p[i].y/D),floorf(p[i].z/D));nxt[i]=head[k];head[k]=i;}}
  for(int k=0;k<nc;k++)if(c[k].type==2&&c[k].k>0){V a=r0[c[k].a];f tb=.10f+.62f*noi(a.x*.011f+7,a.y*.013f+3)+.05f*rnd();if(u>tb)c[k].k=0;}
  static int ca[400000],cb[400000];int m=0;
  for(int i=0;i<n;i++){int X=floorf(p[i].x/D),Y=floorf(p[i].y/D),Z=floorf(p[i].z/D);
   for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)for(int d=-1;d<=1;d++)for(int j=head[hk(X+a,Y+b,Z+d)];j>=0;j=nxt[j])if(j<i){f dx=p[i].x-p[j].x,dy=p[i].y-p[j].y,dz=p[i].z-p[j].z;if(dx*dx+dy*dy+dz*dz<D2*1.2f){
     if(lay[i]==lay[j]){f ax=r0[i].x-r0[j].x,ay=r0[i].y-r0[j].y;if(ax*ax+ay*ay<20*20)continue;}
     if(m<399999){ca[m]=i;cb[m++]=j;}}}}
  for(int it=0;it<14;it++){
   for(int kk=0;kk<nc;kk++){int k=(it&1)?nc-1-kk:kk;C*e=c+k;if(e->k<=0)continue;V*a=p+e->a,*b=p+e->b;f dx=b->x-a->x,dy=b->y-a->y,dz=b->z-a->z,d=sqrtf(dx*dx+dy*dy+dz*dz)+1e-6f;
     if(e->type==2){if(d>7||e->rest<0){e->k=0;continue;}f w=.5f;a->x+=dx*w;a->y+=dy*w;a->z+=dz*w;b->x-=dx*w;b->y-=dy*w;b->z-=dz*w;continue;}
     f w=(d-e->rest)/d*.5f*e->k;if(e->type==1&&d>e->rest)w*=.3f;dx*=w;dy*=w;dz*=w;a->x+=dx;a->y+=dy;a->z+=dz;b->x-=dx;b->y-=dy;b->z-=dz;}
   for(int k=0;k<m;k++){V*a=p+ca[k],*b=p+cb[k];f dx=a->x-b->x,dy=a->y-b->y,dz=a->z-b->z,d=dx*dx+dy*dy+dz*dz;if(d<D2&&d>1e-6f){d=sqrtf(d);f w=(D-d)/d*.35f;dx*=w;dy*=w;dz*=w;a->x+=dx;a->y+=dy;a->z+=dz;b->x-=dx;b->y-=dy;b->z-=dz;}}
   for(int i=0;i<n;i++){V*a=p+i;int h=0;if(a->x>jx){a->x=jx;h=1;}if(a->x<-jx){a->x=-jx;h=1;}if(a->y>jy){a->y=jy;h|=2;}if(a->y<-jy){a->y=-jy;h|=2;}if(a->z>jz){a->z=jz;h|=4;}if(a->z<-jz){a->z=-jz;h|=4;}
     if(h&&it==13){f fr=.35f;if(!(h&1))a->x+=(q[i].x-a->x)*fr;if(!(h&2))a->y+=(q[i].y-a->y)*fr;if(!(h&4))a->z+=(q[i].z-a->z)*fr;}}}
  for(int k=0;k<nc;k++){C*e=c+k;if(e->type==2)continue;V*a=p+e->a,*b=p+e->b;f dx=b->x-a->x,dy=b->y-a->y,dz=b->z-a->z,d=sqrtf(dx*dx+dy*dy+dz*dz);
   if(e->type==1){if(d<e->rest*.86f)e->rest+=(d-e->rest)*.05f;}else if(d<e->rest*.93f&&e->rest>e->r0*.72f)e->rest+=(d-e->rest)*.03f;}
  if(s%500==0){f st=0;int ks=0;for(int k=0;k<nc;k++)if(c[k].type==0){V*a=p+c[k].a,*b=p+c[k].b;f d=hypotf(hypotf(a->x-b->x,a->y-b->y),a->z-b->z)/c[k].r0;st+=fabsf(d-1);ks++;}int br=0,tt=0;for(int k=0;k<nc;k++)if(c[k].type==2){tt++;br+=c[k].k<=0;}fprintf(stderr,"%d jx%.0f jy%.0f jz%.0f strain %.3f contacts %d gerissen %d/%d\n",s,jx,jy,jz,st/ks,m,br,tt);}}
 fwrite(wl,12,FR,o);fwrite(buf,12,(size_t)n*FR,o);fclose(o);return 0;}
