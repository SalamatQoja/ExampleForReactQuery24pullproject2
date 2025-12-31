import { Box, Card, Container, Typography } from "@mui/material";
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import { lightBlue, grey } from "@mui/material/colors";
import { Link, Route } from "react-router";
import django from "../img/django-icon.svg";
import soft from "../img/soft.png";
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import TimelineIcon from '@mui/icons-material/Timeline';

export function FeatureProject() {
    const color1 = grey[100];
    const color2 = lightBlue[700];
    return (
        <Box pt={3} width={1200} bgcolor="white" margin="auto" sx={{ backgroundColor: color1 }}>
            <Container sx={{
                display: "flex", flexDirection: "column", alignItems: "center",
                gap: 3, pb: 3, marginTop: 1
            }}>
                <CollectionsBookmarkOutlinedIcon sx={{ margin: "auto", fontSize: "2.7em" }} />
                <Typography fontWeight={800} textAlign="center" fontSize="1.3em">Featured Projects</Typography>
            </Container>
            <Container style={{ backgroundColor: "white", paddingTop: 20 }}>
                <Container sx={{width: 1290,  display: "flex", flexDirection: "row", marginLeft:-3, pb:1.5 }}>
                    <Container sx={{ display: "flex", flexDirection: "row" }}>
                        <Link to="https://www.djangoproject.com">
                            <img src={django} alt="picture" width={80} />
                        </Link>
                        <Container sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                            <Link to="https://www.djangoproject.com" style={{ color: "red", textDecoration: 0, fontWeight: 600 }}>DJANGO/DJANGO</Link>
                            <Typography>The Web framework for perfectionsts with deadlines</Typography>
                            <Container sx={{ display: "flex", flexDirection: "row", alignItems: "flex-end", gap: 0.6, marginLeft: -3 }}>
                                <LocalOfferOutlinedIcon sx={{ fontSize: 15 }} /><Link to="https://github.com/django/django/labels/bug" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>BUG</Link>
                                <LocalOfferOutlinedIcon sx={{ fontSize: 15 }} /><Link to="https://github.com/django/django/labels/documentation" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>DOCUMENTATION</Link>
                                <LocalOfferOutlinedIcon sx={{ fontSize: 15 }} /><Link to="https://github.com/django/django/labels/tests" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>TESTS</Link>
                                <LocalOfferOutlinedIcon sx={{ fontSize: 15 }} /><Link to="https://github.com/django/django/labels/enhancement" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>ENHANMECEMENT</Link>
                                <TimelineIcon sx={{ fontSize: "1.1em" }} /><Typography sx={{ color: "grey", fontSize: "0.7em", fontWeight: 600 }}>CONTRIBULATOR SCORE:33</Typography>
                            </Container>
                        </Container>
                        <Link to="https://24pullrequests.com/languages/python" style={{ width: 80, height: 20, borderRadius: 4, backgroundColor: color2, color: "white", textAlign: "center", fontWeight: 600, textDecoration: 0, fontSize: "1em", padding: 3 }}>Python</Link>
                    </Container>
                </Container>
                <hr style={{width: 1120 }}/>
                <Container sx={{display: 'flex', flexDirection: "row", pt:1.8, pb:3.3}}>
                    <Link to="www.yiiframework.com">
                        <img src={soft} alt="picture" width={75} />
                    </Link>
                    <Container sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        <Link to="https://www.djangoproject.com" style={{ color: "red", textDecoration: 0, fontWeight: 600 }}>YIISOFT/YII2</Link>
                        <Typography>Yii2: The Fast, Secure and Professional PHP Framework</Typography>
                        <Container sx={{ display: "flex", flexDirection: "row", pt:0.5, gap: 0.29, marginLeft: -3 }}>
                            <LocalOfferOutlinedIcon sx={{ fontSize: 10 }} /><Link to="https://github.com/django/django/labels/bug" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>BUG</Link>
                            <LocalOfferOutlinedIcon sx={{ fontSize: 10 }} /><Link to="https://github.com/django/django/labels/bug" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>DESIGN</Link>
                            <LocalOfferOutlinedIcon sx={{ fontSize: 10 }} /><Link to="https://github.com/django/django/labels/bug" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>FEATURE</Link>
                            <LocalOfferOutlinedIcon sx={{ fontSize: 10 }} /><Link to="https://github.com/django/django/labels/documentation" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>DOCUMENTATION</Link>
                            <LocalOfferOutlinedIcon sx={{ fontSize: 10 }} /><Link to="https://github.com/django/django/labels/tests" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>TESTS</Link>
                            <LocalOfferOutlinedIcon sx={{ fontSize: 10 }} /><Link to="https://github.com/django/django/labels/tests" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>HELP-WANTED</Link>
                            <LocalOfferOutlinedIcon sx={{ fontSize: 10 }} /><Link to="https://github.com/django/django/labels/tests" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>REFACTORING</Link>
                            <LocalOfferOutlinedIcon sx={{ fontSize: 10 }} /><Link to="https://github.com/django/django/labels/enhancement" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>ENHANMECEMENT</Link>
                            <LocalOfferOutlinedIcon sx={{ fontSize: 10 }} /><Link to="https://github.com/django/django/labels/enhancement" style={{ color: "red", textDecoration: 0, fontWeight: 600, fontSize: 11 }}>GOOD FIRST ISSUE</Link>
                            <TimelineIcon sx={{ fontSize: "1.1em" }} /><Typography sx={{ color: "grey", fontSize: "0.7em", fontWeight: 600 }}>CONTRIBULATOR SCORE:39</Typography>
                        </Container>
                    </Container>
                    <Link to="https://24pullrequests.com/languages/python" style={{ width: 80, height: 20, borderRadius: 4, backgroundColor: color2, color: "white", textAlign: "center", fontWeight: 600, textDecoration: 0, fontSize: "1em", padding: 3 }}>PHP</Link>
                </Container>
            </Container>
        </Box>
    )
}