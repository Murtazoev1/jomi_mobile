import { useState } from 'react';
import { BookOpen, ExternalLink, Search } from 'lucide-react';

interface Book {
  id: string; title: string; author: string; subject: string;
  url: string; color: string; flag?: string;
}

// Замени URL на настоящие ссылки когда найдёшь книги
const BOOKS: Book[] = [

  { id:'3',  title:'Физика 8',                              author:'Физика 8-синф',                        subject:'Физика',        url:'https://marifat.tj/book/epub?book=62dfd0bea18e5_1658835134.epub&id=167',          color:'#F9C784', flag:'🇹🇯' },
  { id:'4',  title:'Химия 8',                               author:'Химия 8-синф',                         subject:'Химия',         url:'https://marifat.tj/book/epub?book=6461cada6be17_1684130522.epub&id=385',          color:'#A8D8A8', flag:'🇹🇯' },
  { id:'5',  title:'Биология 8',                            author:'Биология 8-синф',                      subject:'Биология',      url:'https://example.com/biologiya-8',       color:'#C8E6A8', flag:'🇹🇯' },
  { id:'6',  title:'Таърихи халқи тоҷик 8',                 author:'Таърихи халқи тоҷик 8-синф',           subject:'Таърихи х.т.', url:'https://marifat.tj/book/epub?book=62dfd4babca70_1658836154.epub&id=175',   color:'#F9C784', flag:'🇹🇯' },
  { id:'7',  title:'Таърихи умумӣ 8',                       author:'Таърихи умумӣ 8-синф',                 subject:'Таърихи умумӣ',url:'https://marifat.tj/book/epub?book=62dfd1ec96334_1658835436.epub&id=170',   color:'#FFD9A8', flag:'🇹🇯' },
  { id:'8',  title:'Забони тоҷикӣ 8',                       author:'Забони тоҷикӣ 8-синф',                 subject:'Забони тоҷикӣ',url:'https://marifat.tj/book/epub?book=62dfd5b3eeb32_1658836403.epub&id=179',   color:'#E8AADD', flag:'🇹🇯' },
  { id:'9',  title:'Адабиёт 8',                             author:'Адабиёт 8-синф',                       subject:'Адабиёт',       url:'https://marifat.tj/book/epub?book=62e3c888935ff_1659095176.epub&id=183',        color:'#F9C8A8', flag:'🇹🇯' },
  { id:'10', title:'Забони русӣ 8',                         author:'Забони русӣ 8-синф',                   subject:'Забони русӣ',  url:'https://marifat.tj/book/epub?book=62e3cbcfc7a15_1659096015.epub&id=173',     color:'#D8A8C8', flag:'🇹🇯' },
  { id:'11', title:'Ҷуғрофия 8',                            author:'Ҷуғрофия 8-синф',                      subject:'Ҷуғрофия',     url:'https://marifat.tj/book/epub?book=62dfd51686f17_1658836246.epub&id=177',       color:'#A8D8D8', flag:'🇹🇯' },
  { id:'12', title:'Технология 8',                          author:'Технология 8-синф',                    subject:'Технология',    url:'https://marifat.tj/admin/booksfiles/62dfd6a4b88cf_1658836644.pdf',     color:'#F9A8C9', flag:'🇹🇯' },
  { id:'14', title:'Solutions (3rd Ed.) Intermediate',      author:'Tim Falla, Paul A. Davies',            subject:'Забони англисӣ',url:'https://fliphtml5.com/hzerv/uccu/Solutions_Pre-Intermediate_3ed_Student%26%2339%3Bs_Book/',     color:'#FFD700', flag:'🇬🇧' },
  { id:'15', title:'Solutions (3rd Ed.) Pre-Intermediate',  author:'Tim Falla, Paul A. Davies',            subject:'Забони англисӣ',url:'https://fliphtml5.com/hzerv/uccu/Solutions_Pre-Intermediate_3ed_Student%26%2339%3Bs_Book/', flag:'🇬🇧' },
  { id:'16', title:'Complete Mathematics (Cambridge Sec. 3)',author:'Oxford University Press',             subject:'Алгебра',       url:'https://download.fimsschools.com/English/Mathematics%20for%20Cambridge%20Secondary%20Book%203.pdf',  color:'#7EC8E3', flag:'🇬🇧' },
  { id:'17', title:'Oxford Computing 8',                    author:'Alison Page',                          subject:'Информатика',   url:'https://online.flipbuilder.com/rslc/siun/',color:'#56CCF2', flag:'🇬🇧' },
  { id:'18', title:'Oxford Science Physics 8',              author:'Oxford University Press',              subject:'Физика',        url:'https://example.com/oxford-physics-8',  color:'#F9C784', flag:'🇬🇧' },
  { id:'19', title:'Oxford Science Chemistry 8',            author:'Oxford University Press',              subject:'Химия',         url:'https://example.com/oxford-chem-8',     color:'#A8D8A8', flag:'🇬🇧' },
  { id:'20', title:'Oxford Science Biology 8',              author:'Oxford University Press',              subject:'Биология',      url:'https://example.com/oxford-bio-8',      color:'#C8E6A8', flag:'🇬🇧' },
];

export function Library() {
  const [search, setSearch] = useState('');

  const filtered = BOOKS.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase()) ||
    b.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 32, minHeight: '100vh', background: 'var(--jomi-page-bg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <BookOpen size={24} color={'var(--jomi-primary)'}/>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: 'var(--jomi-text-primary)', margin: 0 }}>Библиотека</h1>
        <span style={{ fontSize: 12, color: '#94a3b8', background: 'var(--jomi-card-border)', padding: '2px 10px', borderRadius: 20 }}>{BOOKS.length} книг</span>
      </div>

      <div style={{ position: 'relative', marginBottom: 24, maxWidth: 400 }}>
        <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}/>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Поиск книг..."
          style={{ width: '100%', paddingLeft: 38, paddingRight: 14, paddingTop: 10, paddingBottom: 10, borderRadius: 12, border: `2px solid var(--jomi-card-border)`, outline: 'none', fontSize: 14, background: 'white', boxSizing: 'border-box' }}
          onFocus={e => e.target.style.borderColor = 'var(--jomi-primary)'} onBlur={e => e.target.style.borderColor = 'var(--jomi-card-border)'}/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 16 }}>
        {filtered.map(book => (
          <a key={book.id} href={book.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
            <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', border: `1px solid var(--jomi-card-border)`, transition: 'all 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-4px)'; el.style.boxShadow = `0 8px 24px var(--jomi-primary)26`; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(0)'; el.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'; }}>
              <div style={{ height: 130, background: book.color, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <BookOpen size={38} color="rgba(255,255,255,0.85)"/>
                <div style={{ position: 'absolute', top: 8, right: 8, fontSize: 18 }}>{book.flag}</div>
                <div style={{ position: 'absolute', bottom: 8, right: 8 }}>
                  <ExternalLink size={13} color="rgba(255,255,255,0.6)"/>
                </div>
              </div>
              <div style={{ padding: '12px 14px' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--jomi-text-primary)', lineHeight: 1.3, marginBottom: 4 }}>{book.title}</div>
                <div style={{ fontSize: 10, color: '#94a3b8', marginBottom: 8, lineHeight: 1.3 }}>{book.author}</div>
                <div style={{ display: 'inline-block', fontSize: 10, fontWeight: 600, color: 'var(--jomi-primary)', background: 'var(--jomi-card-border)', padding: '2px 8px', borderRadius: 20 }}>{book.subject}</div>
              </div>
            </div>
          </a>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
          <BookOpen size={40} style={{ marginBottom: 12, opacity: 0.3 }}/>
          <p style={{ margin: 0 }}>Книг не найдено</p>
        </div>
      )}
    </div>
  );
}
