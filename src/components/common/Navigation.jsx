import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/#contact' }
];

/** 상단 고정 내비게이션. md 미만에서는 메뉴 버튼 + Drawer */
function Navigation() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  const renderLinks = (sx, onClick) =>
    navItems.map(({ label, to }) => {
      const active = pathname === to;
      return (
        <Box
          key={label}
          component={Link}
          to={to}
          onClick={onClick}
          aria-current={active ? 'page' : undefined}
          sx={{
            color: active ? 'secondary.main' : 'text.primary',
            fontWeight: 500,
            textDecoration: 'none',
            transition: 'color 0.2s ease',
            '&:hover': { color: 'secondary.main' },
            ...sx
          }}
        >
          {label}
        </Box>
      );
    });

  return (
    <>
      <AppBar
        position="sticky"
        sx={{ bgcolor: 'rgba(26, 22, 19, 0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid', borderColor: 'divider', boxShadow: 'none' }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: '63px !important', justifyContent: 'space-between' }}>
            <Box
              component={Link}
              to="/"
              sx={{ color: 'secondary.main', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em', textDecoration: 'none', py: 1, '&:hover': { color: 'secondary.light' } }}
            >
              Brian Ungjun Yeo
            </Box>
            <Box component="nav" aria-label="주 메뉴" sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, mr: -2 }}>
              {renderLinks({ px: 2, py: 1.25, fontSize: '0.95rem' })}
            </Box>
            <IconButton color="inherit" edge="end" aria-label="메뉴 열기" aria-expanded={open} onClick={() => setOpen(true)} sx={{ display: { md: 'none' } }}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={open}
        onClose={close}
        sx={{ display: { md: 'none' } }}
        slotProps={{ paper: { 'aria-label': '메뉴', sx: { width: 'min(80vw, 320px)', bgcolor: 'background.paper', backgroundImage: 'none', px: 3, py: 1 } } }}
      >
        <IconButton aria-label="메뉴 닫기" onClick={close} sx={{ alignSelf: 'flex-end', mr: -1 }}>
          <CloseIcon />
        </IconButton>
        <Box component="nav" aria-label="모바일 메뉴" sx={{ display: 'flex', flexDirection: 'column' }}>
          {renderLinks({ py: 2, fontSize: '1.35rem', borderBottom: '1px solid', borderColor: 'divider' }, close)}
        </Box>
      </Drawer>
    </>
  );
}

export default Navigation;
