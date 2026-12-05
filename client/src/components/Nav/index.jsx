import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CompassCalibrationIcon from "@mui/icons-material/CompassCalibration";
import gsap from "gsap";
import { socialLinks } from "../../utils/links";

// Mobile/tablet menu: same ink-and-parchment look as the corner dock and
// page-turn buttons, instead of MUI's default white.
const menuButtonSx = {
  backgroundColor: "var(--tan)",
  color: "var(--brown)",
  border: "2px solid var(--black)",
  boxShadow: "3px 3px 0 var(--black)",
  p: "6px",
  transition: "transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s",
  "&:hover, &.Mui-focusVisible": {
    backgroundColor: "var(--dark-tan)",
    transform: "translate(-1px, -1px)",
    boxShadow: "4px 4px 0 var(--black)",
  },
  "&.Mui-focusVisible": { outline: "3px solid var(--tan)", outlineOffset: "2px" },
};

const menuPaperSx = {
  mt: 1.5,
  minWidth: 210,
  backgroundColor: "var(--tan)",
  border: "2px solid var(--black)",
  borderRadius: "8px",
  boxShadow: "4px 4px 0 var(--black)",
  "& .MuiMenu-list": { py: 0.75 },
};

const menuItemSx = {
  color: "var(--brown)",
  fontFamily: "'Merienda', cursive",
  fontWeight: "bold",
  "&:hover, &.Mui-focusVisible": { backgroundColor: "var(--dark-tan)", color: "var(--black)" },
};

export default function PirateNav() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const navRef = useRef();

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1100);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Entrance animation — runs once on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        navRef.current,
        { y: -70, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }
      ).fromTo(
        ".nav-link-item",
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, stagger: 0.07, duration: 0.35, ease: "power2.out" },
        "-=0.2"
      );
    }, navRef);
    return () => ctx.revert();
  }, []);

  const links = [
    { name: "Feed Sioux Falls", path: "/feed-sioux-falls" },
    { name: "Projects", path: "/projects" },
    { name: "Technologies", path: "/technologies" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Mobile", path: "/phone" },
    { name: "Who Is...?", path: "/whois" },
  ];

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  return (
    <div ref={navRef}>
      <AppBar
        position="static"
        sx={{ backgroundColor: "var(--brown)", borderBottom: "2px solid var(--black)" }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            className="nav-link-item"
            sx={{ textDecoration: "none", color: "var(--tan)", fontWeight: "bold", fontFamily: "'Merienda', cursive" }}
          >
            Home
          </Typography>

          {isDesktop ? (
            <Box sx={{ display: "flex", gap: 3, alignItems: "center" }}>
              {links.map((link) => (
                <Typography
                  key={link.name}
                  component={Link}
                  to={link.path}
                  className="nav-link-item"
                  sx={{
                    textDecoration: "none",
                    color: "var(--tan)",
                    fontFamily: "'Merienda', cursive",
                    fontSize: "0.9rem",
                    "&:hover": { color: "var(--dark-tan)" },
                  }}
                >
                  {link.name}
                </Typography>
              ))}
              {socialLinks.map((link) => (
                <Typography
                  key={link.id}
                  component="a"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="nav-link-item"
                  sx={{
                    textDecoration: "none",
                    color: "var(--brown)",
                    backgroundColor: "var(--tan)",
                    borderRadius: "999px",
                    px: 1.25,
                    fontFamily: "'Merienda', cursive",
                    fontSize: "0.85rem",
                    fontWeight: "bold",
                    "&:hover": { backgroundColor: "var(--dark-tan)" },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          ) : (
            <div>
              <IconButton
                onClick={handleMenuOpen}
                sx={menuButtonSx}
                aria-label={anchorEl ? "Close menu" : "Open menu"}
                aria-haspopup="true"
                aria-expanded={Boolean(anchorEl)}
              >
                {anchorEl ? (
                  <CloseIcon sx={{ color: "var(--brown)" }} />
                ) : (
                  <CompassCalibrationIcon sx={{ color: "var(--brown)" }} />
                )}
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                PaperProps={{ sx: menuPaperSx }}
              >
                {links.map((link) => (
                  <MenuItem
                    key={link.name}
                    onClick={handleMenuClose}
                    component={Link}
                    to={link.path}
                    sx={{ ...menuItemSx, color: "var(--black)" }}
                  >
                    {link.name}
                  </MenuItem>
                ))}
                <Divider
                  sx={{ my: 0.5, mx: 1.5, borderColor: "var(--brown)", borderStyle: "dashed", borderBottomWidth: 2 }}
                />
                {socialLinks.map((link) => (
                  <MenuItem
                    key={link.id}
                    onClick={handleMenuClose}
                    component="a"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    sx={menuItemSx}
                  >
                    {link.label} ↗
                  </MenuItem>
                ))}
              </Menu>
            </div>
          )}
        </Toolbar>
      </AppBar>
    </div>
  );
}
