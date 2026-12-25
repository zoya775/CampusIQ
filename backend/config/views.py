from django.conf import settings
from django.views.static import serve
from django.views.decorators.clickjacking import xframe_options_exempt


@xframe_options_exempt
def serve_media(request, path):
    return serve(
        request,
        path,
        document_root=settings.MEDIA_ROOT
    )